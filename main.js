const { app, BrowserWindow, ipcMain, dialog, shell, screen, Menu, protocol } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { getMessages, normalizeLanguage } = require('./locales.js');

const WINDOWS_DIRECTORY = path.join(__dirname, 'windows');
const PHOTO_MOVEMENT_INTERVAL_MS = 40;
const PHOTO_MOVEMENT_STEP_SECONDS = 0.04;

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app-media',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      stream: true,
      bypassCSP: true
    }
  }
]);

let mainWindow = null;
let photoWindows = [];
let overlayWindows = [];
let extraVideoWindows = [];
let alertPool = [];
let movementTimer = null;
let imageSwapTimer = null;
let alertSpawnTimer = null;
let forceQuit = false;
let chaosStarted = false;
let closeDialogOpen = false;
let alertPoolCreated = false;
let alertIndex = 0;

let appLanguage = 'en';
let appMessages = getMessages('en');

const IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'avif', 'svg']);
const AUDIO_EXTENSIONS = new Set(['mp3', 'wav', 'ogg', 'flac', 'm4a', 'aac', 'opus', 'webm']);
const VIDEO_EXTENSIONS = new Set(['webm', 'mp4', 'mov', 'avi', 'mkv', 'm4v', 'wmv']);
const INTERFACE_ASSET_NAMES = new Set(['title.png', 'x.png', 'ig.png', 'github.png', 'heart.png']);

const assetIndex = {
  images: [],
  videos: [],
  destroyVideo: null,
  heartVideo: null,
  mainAudio: null,
  extraAudios: [],
  pathById: new Map()
};
let assetsReady = false;
let assetInitializationPromise = null;
const mediaCache = new Map();

function getFileExtension(name) {
  const dotIndex = name.lastIndexOf('.');
  return dotIndex < 0 ? '' : name.slice(dotIndex + 1).toLowerCase();
}

function getMimeType(name) {
  const extension = getFileExtension(name);
  if (extension === 'png') return 'image/png';
  if (extension === 'gif') return 'image/gif';
  if (extension === 'webp') return 'image/webp';
  if (extension === 'bmp') return 'image/bmp';
  if (extension === 'svg') return 'image/svg+xml';
  if (extension === 'avif') return 'image/avif';
  if (extension === 'mp3') return 'audio/mpeg';
  if (extension === 'wav') return 'audio/wav';
  if (extension === 'ogg') return 'audio/ogg';
  if (extension === 'flac') return 'audio/flac';
  if (extension === 'm4a' || extension === 'aac') return 'audio/mp4';
  if (extension === 'webm') return 'video/webm';
  if (extension === 'mp4' || extension === 'm4v') return 'video/mp4';
  if (extension === 'mov') return 'video/quicktime';
  if (extension === 'mkv') return 'video/x-matroska';
  if (extension === 'avi') return 'video/x-msvideo';
  return 'image/jpeg';
}

function shuffleArray(items) {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const temporary = copy[index];
    copy[index] = copy[randomIndex];
    copy[randomIndex] = temporary;
  }
  return copy;
}

async function collectFiles(directory, collected = []) {
  let entries;
  try {
    entries = await fs.promises.readdir(directory, { withFileTypes: true });
  } catch {
    return collected;
  }
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) await collectFiles(fullPath, collected);
    else if (entry.isFile()) collected.push(fullPath);
  }
  return collected;
}

function findAssetsRoot() {
  const candidates = [
    path.join(__dirname, 'assets'),
    path.join(process.resourcesPath || '', 'assets'),
    path.join(path.dirname(app.getPath('exe')), 'assets')
  ];
  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) return candidate;
    } catch {}
  }
  return path.join(__dirname, 'assets');
}

function initializeAssets() {
  if (assetInitializationPromise) return assetInitializationPromise;
  assetInitializationPromise = (async () => {
    try {
      const assetsRoot = findAssetsRoot();
      const files = await collectFiles(assetsRoot);
      const imagePaths = [];
      const audioPaths = [];
      const videoPaths = [];

      for (const filePath of files) {
        const extension = getFileExtension(path.basename(filePath));
        if (IMAGE_EXTENSIONS.has(extension)) imagePaths.push(filePath);
        else if (VIDEO_EXTENSIONS.has(extension)) videoPaths.push(filePath);
        else if (AUDIO_EXTENSIONS.has(extension)) audioPaths.push(filePath);
      }

      imagePaths.sort();
      audioPaths.sort();
      videoPaths.sort();

      let nextImageId = 0;
      for (const filePath of imagePaths) {
        const name = path.basename(filePath);
        const lowerName = name.toLowerCase();
        if (INTERFACE_ASSET_NAMES.has(lowerName)) continue;
        const imageId = nextImageId++;
        const entry = { id: imageId, name, filePath };
        assetIndex.pathById.set('img/' + imageId, filePath);
        assetIndex.images.push(entry);
      }

      let mainAudioPath = audioPaths.find((filePath) => path.basename(filePath).toLowerCase() === 'hongkong.mp3');
      if (!mainAudioPath && audioPaths.length) {
        mainAudioPath = audioPaths[Math.floor(Math.random() * audioPaths.length)];
      }
      if (mainAudioPath) {
        assetIndex.pathById.set('audio/0', mainAudioPath);
        assetIndex.mainAudio = {
          id: 0,
          name: path.basename(mainAudioPath),
          filePath: mainAudioPath,
          maxed: path.basename(mainAudioPath).toLowerCase() === 'hongkong.mp3'
        };
      }

      assetIndex.extraAudios = [];
      let nextAudioId = 0;
      for (const filePath of audioPaths) {
        if (mainAudioPath && filePath === mainAudioPath) continue;
        const audioId = nextAudioId++;
        assetIndex.pathById.set('extra-audio/' + audioId, filePath);
        assetIndex.extraAudios.push({
          id: audioId,
          name: path.basename(filePath),
          url: 'app-media://extra-audio/' + audioId
        });
      }

      const usedVideoIds = new Set();
      for (const filePath of videoPaths) {
        const name = path.basename(filePath);
        const lowerName = name.toLowerCase();
        let videoId = null;
        if (lowerName.startsWith('destroy') && !usedVideoIds.has('destroy')) videoId = 'destroy';
        else if ((lowerName.startsWith('heart') || lowerName.includes('nevergonnagiveyouup')) && !usedVideoIds.has('heart')) videoId = 'heart';
        else {
          let nextVideoNumber = 0;
          while (usedVideoIds.has('v' + nextVideoNumber)) nextVideoNumber++;
          videoId = 'v' + nextVideoNumber;
        }
        usedVideoIds.add(videoId);
        assetIndex.pathById.set('video/' + videoId, filePath);
        const entry = { id: videoId, name, filePath };
        assetIndex.videos.push(entry);
        if (videoId === 'destroy') assetIndex.destroyVideo = entry;
        if (videoId === 'heart') assetIndex.heartVideo = entry;
      }
    } catch {}
    assetsReady = true;
    return assetIndex;
  })();
  return assetInitializationPromise;
}

function findVideoByPrefix(prefix) {
  const lowerPrefix = prefix.toLowerCase();
  const foundEntry = assetIndex.videos.find((video) => video.name.toLowerCase().includes(lowerPrefix));
  if (foundEntry) {
    if (!assetIndex.pathById.has('video/' + foundEntry.id)) {
      assetIndex.pathById.set('video/' + foundEntry.id, foundEntry.filePath);
    }
    return foundEntry;
  }

  const assetsRoot = findAssetsRoot();
  const videoDirectory = path.join(assetsRoot, 'video');
  const directName = lowerPrefix.endsWith('.webm') ? prefix : prefix + '.webm';
  const directPath = path.join(videoDirectory, directName);
  if (fs.existsSync(directPath)) {
    const entry = { id: 'direct-' + prefix, name: path.basename(directPath), filePath: directPath };
    assetIndex.pathById.set('video/' + entry.id, directPath);
    return entry;
  }
  try {
    const fileNames = fs.readdirSync(videoDirectory);
    const match = fileNames.find((name) => name.toLowerCase().includes(lowerPrefix));
    if (match) {
      const fullPath = path.join(videoDirectory, match);
      const entry = { id: 'direct-' + match, name: match, filePath: fullPath };
      assetIndex.pathById.set('video/' + entry.id, fullPath);
      return entry;
    }
  } catch {}
  return null;
}
function isWindows() {
  return process.platform === 'win32';
}

function detectAppLanguage() {
  let locale = '';
  try {
    locale = app.getSystemLocale ? app.getSystemLocale() : '';
  } catch {}
  if (!locale) {
    try { locale = app.getLocale(); } catch {}
  }
  appLanguage = normalizeLanguage(locale);
  appMessages = getMessages(appLanguage);
}

function registerMediaProtocol() {
  protocol.handle('app-media', async (request) => {
    if (!assetsReady && assetInitializationPromise) {
      try { await assetInitializationPromise; } catch {}
    }
    const requestUrl = new URL(request.url);
    const assetKey = requestUrl.hostname + '/' + requestUrl.pathname.replace(/^\/+/, '');
    const filePath = assetIndex.pathById.get(assetKey);
    if (!filePath) {
      return new Response('Not found', { status: 404 });
    }
    let fileBuffer = mediaCache.get(filePath);
    if (!fileBuffer) {
      try {
        fileBuffer = await fs.promises.readFile(filePath);
        mediaCache.set(filePath, fileBuffer);
      } catch {
        return new Response('Read error', { status: 500 });
      }
    }
    const mimeType = getMimeType(path.basename(filePath));
    const rangeHeader = request.headers.get('range');
    if (rangeHeader) {
      const rangeMatch = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
      if (rangeMatch) {
        let rangeStart = rangeMatch[1] ? parseInt(rangeMatch[1], 10) : 0;
        let rangeEnd = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : fileBuffer.length - 1;
        if (isNaN(rangeStart)) rangeStart = 0;
        if (isNaN(rangeEnd) || rangeEnd >= fileBuffer.length) rangeEnd = fileBuffer.length - 1;
        if (rangeStart <= rangeEnd) {
          const chunk = fileBuffer.subarray(rangeStart, rangeEnd + 1);
          return new Response(chunk, {
            status: 206,
            headers: {
              'Content-Type': mimeType,
              'Content-Range': 'bytes ' + rangeStart + '-' + rangeEnd + '/' + fileBuffer.length,
              'Accept-Ranges': 'bytes',
              'Content-Length': String(chunk.length),
              'Cache-Control': 'max-age=3600',
              'Access-Control-Allow-Origin': '*'
            }
          });
        }
      }
    }
    return new Response(fileBuffer, {
      headers: {
        'Content-Type': mimeType,
        'Content-Length': String(fileBuffer.length),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'max-age=3600',
        'Access-Control-Allow-Origin': '*'
      }
    });
  });
}
function cleanupTimers() {
  if (movementTimer) { clearInterval(movementTimer); movementTimer = null; }
  if (imageSwapTimer) { clearInterval(imageSwapTimer); imageSwapTimer = null; }
  if (alertSpawnTimer) { clearInterval(alertSpawnTimer); alertSpawnTimer = null; }

  for (const photoWindow of photoWindows) {
    try { if (!photoWindow.win.isDestroyed()) photoWindow.win.destroy(); } catch {}
  }
  photoWindows = [];

  for (const overlayWindow of overlayWindows) {
    try { if (!overlayWindow.isDestroyed()) overlayWindow.destroy(); } catch {}
  }
  overlayWindows = [];

  for (const videoWindow of extraVideoWindows) {
    try { if (!videoWindow.isDestroyed()) videoWindow.destroy(); } catch {}
  }
  extraVideoWindows = [];

  for (const slot of alertPool) {
    try { if (slot.timer) clearTimeout(slot.timer); } catch {}
    try { if (slot.win && !slot.win.isDestroyed()) slot.win.destroy(); } catch {}
  }
  alertPool = [];
}

function quitAll() {
  forceQuit = true;
  cleanupTimers();
  app.quit();
}

function playDestroyVideo() {
  const openDestroyWindow = () => {
    const entry = assetIndex.destroyVideo || findVideoByPrefix('destroy');
    if (entry) openVideoWindow(entry);
  };
  if (assetsReady) openDestroyWindow();
  else initializeAssets().then(openDestroyWindow).catch(() => {});
}

function requestQuit() {
  quitAll();
}

function openVideoWindow(entry) {
  if (!entry || !entry.filePath) return null;
  if (!fs.existsSync(entry.filePath)) return null;

  if (!assetIndex.pathById.has('video/' + entry.id)) {
    assetIndex.pathById.set('video/' + entry.id, entry.filePath);
  }

  const videoWindow = new BrowserWindow({
    width: 840,
    height: 480,
    minWidth: 480,
    minHeight: 270,
    useContentSize: true,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    roundedCorners: true,
    hasShadow: true,
    title: entry.name,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      backgroundThrottling: false,
      devTools: false,
      spellcheck: false
    }
  });

  videoWindow.setMenuBarVisibility(false);
  videoWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  const sendMaximizedState = () => {
    if (!videoWindow.isDestroyed()) {
      videoWindow.webContents.send('window-controls:maximized', videoWindow.isMaximized());
    }
  };
  videoWindow.on('maximize', sendMaximizedState);
  videoWindow.on('unmaximize', sendMaximizedState);
  videoWindow.webContents.on('did-finish-load', sendMaximizedState);

  videoWindow.loadFile(path.join(WINDOWS_DIRECTORY, 'video-player.html'), {
    query: { videoId: String(entry.id), language: appLanguage }
  });

  extraVideoWindows.push(videoWindow);
  return videoWindow;
}

function handleCloseAttempt() {
  if (forceQuit) return;
  if (closeDialogOpen) return;
  closeDialogOpen = true;

  const options = {
    type: 'question',
    buttons: [appMessages.dialogExit, appMessages.dialogCancel],
    defaultId: 1,
    cancelId: 1,
    title: appMessages.dialogTitle,
    message: appMessages.dialogMessage
  };

  const parentWindow =
    mainWindow && !mainWindow.isDestroyed() && !mainWindow.isMinimized() ? mainWindow : null;

  const messageBoxPromise = parentWindow
    ? dialog.showMessageBox(parentWindow, options)
    : dialog.showMessageBox(options);

  messageBoxPromise
    .then(({ response }) => {
      closeDialogOpen = false;
      if (response === 0) {
        quitAll();
      } else {
        playDestroyVideo();
      }
    })
    .catch(() => {
      closeDialogOpen = false;
    });
}
function createMainWindow() {
  const iconIco = path.join(__dirname, 'build', 'Gaymer-Optimizer.ico');
  const iconPng = path.join(__dirname, 'build', 'icon.png');
  const windowIcon = fs.existsSync(iconIco) ? iconIco : (fs.existsSync(iconPng) ? iconPng : undefined);

  mainWindow = new BrowserWindow({
    width: 840,
    height: 480,
    minWidth: 720,
    minHeight: 420,
    useContentSize: true,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    roundedCorners: true,
    hasShadow: true,
    title: 'Gaymer Optimizer',
    icon: windowIcon,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      backgroundThrottling: false,
      devTools: false,
      spellcheck: false
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.loadFile(path.join(__dirname, 'index.html'), {
    query: { language: appLanguage }
  });

  const sendMaximizedState = () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('window-controls:maximized', mainWindow.isMaximized());
    }
  };
  mainWindow.on('maximize', sendMaximizedState);
  mainWindow.on('unmaximize', sendMaximizedState);
  mainWindow.webContents.on('did-finish-load', sendMaximizedState);

  mainWindow.on('close', (event) => {
    if (forceQuit) return;
    event.preventDefault();
    handleCloseAttempt();
  });
}

function createPhotoWindow(image) {
  const bounds = screen.getPrimaryDisplay().bounds;
  const width = 220 + Math.floor(Math.random() * 80);
  const height = 200 + Math.floor(Math.random() * 80);

  const state = {
    width,
    height,
    x: bounds.x + Math.random() * Math.max(1, bounds.width - width),
    y: bounds.y + Math.random() * Math.max(1, bounds.height - height),
    velocityX: (Math.random() < 0.5 ? -1 : 1) * (400 + Math.random() * 600),
    velocityY: (Math.random() < 0.5 ? -1 : 1) * (400 + Math.random() * 600),
    bounds
  };

  const photoWindow = new BrowserWindow({
    x: Math.round(state.x),
    y: Math.round(state.y),
    width,
    height,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    hasShadow: true,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    skipTaskbar: true,
    focusable: false,
    alwaysOnTop: true,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      backgroundThrottling: false,
      devTools: false,
      spellcheck: false
    }
  });

  photoWindow.setAlwaysOnTop(true, 'floating');
  photoWindow.loadFile(path.join(WINDOWS_DIRECTORY, 'photo-window.html'), {
    query: { imageId: String(image.id) }
  });
  photoWindow.once('ready-to-show', () => {
    if (!photoWindow.isDestroyed()) photoWindow.showInactive();
  });

  const entry = { win: photoWindow, imageId: image.id, ...state };
  photoWindows.push(entry);
  return entry;
}

function createPhotoWindowsProgressively(images) {
  let nextIndex = 0;
  const createNextWindow = () => {
    if (forceQuit || nextIndex >= images.length) return;
    createPhotoWindow(images[nextIndex]);
    nextIndex++;
    if (nextIndex < images.length) setImmediate(createNextWindow);
  };
  createNextWindow();
}

function startPhotoMovement() {
  movementTimer = setInterval(() => {
    for (const photo of photoWindows) {
      if (photo.win.isDestroyed()) continue;
      const deltaTime = PHOTO_MOVEMENT_STEP_SECONDS;
      photo.x += photo.velocityX * deltaTime;
      photo.y += photo.velocityY * deltaTime;

      const leftBoundary = photo.bounds.x;
      const topBoundary = photo.bounds.y;
      const rightBoundary = photo.bounds.x + photo.bounds.width - photo.width;
      const bottomBoundary = photo.bounds.y + photo.bounds.height - photo.height;

      if (photo.x <= leftBoundary) { photo.x = leftBoundary; photo.velocityX = Math.abs(photo.velocityX); }
      if (photo.x >= rightBoundary) { photo.x = rightBoundary; photo.velocityX = -Math.abs(photo.velocityX); }
      if (photo.y <= topBoundary) { photo.y = topBoundary; photo.velocityY = Math.abs(photo.velocityY); }
      if (photo.y >= bottomBoundary) { photo.y = bottomBoundary; photo.velocityY = -Math.abs(photo.velocityY); }

      try {
        photo.win.setPosition(Math.round(photo.x), Math.round(photo.y), false);
      } catch {}
    }
  }, PHOTO_MOVEMENT_INTERVAL_MS);
}

function startPhotoImageSwap(images) {
  if (!images.length) return;
  imageSwapTimer = setInterval(() => {
    const aliveWindows = photoWindows.filter((photo) => !photo.win.isDestroyed());
    if (!aliveWindows.length) return;
    const swapCount = Math.min(2, aliveWindows.length);
    const alreadyUpdated = new Set();

    for (let index = 0; index < swapCount; index++) {
      const candidates = aliveWindows.filter((photo) => !alreadyUpdated.has(photo));
      if (!candidates.length) break;
      const photo = candidates[Math.floor(Math.random() * candidates.length)];
      alreadyUpdated.add(photo);

      const usedByOthers = new Set(
        aliveWindows.filter((other) => other !== photo).map((other) => other.imageId)
      );
      const choices = images.filter(
        (image) => image.id !== photo.imageId && !usedByOthers.has(image.id)
      );
      if (!choices.length) continue;

      const nextImage = choices[Math.floor(Math.random() * choices.length)];
      photo.imageId = nextImage.id;
      const imageUrl = 'app-media://img/' + nextImage.id;
      try {
        photo.win.webContents.executeJavaScript(
          '(function () { var image = document.getElementById("photo-image"); if (image) image.src = ' + JSON.stringify(imageUrl) + '; })();',
          true
        ).catch(() => {});
      } catch {}
    }
  }, 1300);
}

function createBloodOverlay() {
  const displays = screen.getAllDisplays();

  for (const display of displays) {
    const bounds = display.bounds;

    const overlayWindow = new BrowserWindow({
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: bounds.height,
      frame: false,
      transparent: true,
      backgroundColor: '#00000000',
      hasShadow: false,
      resizable: false,
      movable: false,
      minimizable: false,
      maximizable: false,
      skipTaskbar: true,
      focusable: false,
      alwaysOnTop: true,
      show: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        backgroundThrottling: false,
        devTools: false,
        spellcheck: false
      }
    });

    overlayWindow.setIgnoreMouseEvents(true, { forward: true });
    overlayWindow.setAlwaysOnTop(true, 'floating');
    overlayWindow.loadFile(path.join(WINDOWS_DIRECTORY, 'blood-overlay.html'), {
      query: { language: appLanguage }
    });
    overlayWindow.once('ready-to-show', () => {
      if (!overlayWindow.isDestroyed()) overlayWindow.showInactive();
    });

    overlayWindows.push(overlayWindow);
  }
}

function createAlertPool() {
  if (alertPoolCreated) return;
  alertPoolCreated = true;

  for (let index = 0; index < 3; index++) {
    const alertWindow = new BrowserWindow({
      x: 0,
      y: 0,
      width: 460,
      height: 230,
      frame: false,
      transparent: true,
      backgroundColor: '#00000000',
      hasShadow: true,
      resizable: false,
      movable: false,
      minimizable: false,
      maximizable: false,
      skipTaskbar: true,
      alwaysOnTop: true,
      show: false,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
        backgroundThrottling: false,
        devTools: false
      }
    });

    alertWindow.setAlwaysOnTop(true, 'screen-saver');
    alertWindow.loadFile(path.join(WINDOWS_DIRECTORY, 'fake-alert.html'), {
      query: { language: appLanguage }
    });
    const slot = { win: alertWindow, busy: false, timer: null, pendingText: null };
    alertWindow.webContents.on('did-finish-load', () => {
      if (slot.pendingText) {
        try { alertWindow.webContents.send('alert:show', slot.pendingText); } catch {}
        slot.pendingText = null;
      }
    });
    alertPool.push(slot);
  }
}

function spawnAlert() {
  if (!alertPool.length) return;
  const baseText = appMessages.alertBody;
  const variant = alertIndex % 3;
  alertIndex++;
  let alertText = baseText;
  if (variant === 1) alertText = baseText + '<br><br>' + baseText;
  if (variant === 2) alertText = baseText + '<br>' + baseText + '<br>' + baseText + '<br>' + baseText;

  const alertWidth = 460;
  const alertHeight = 230;
  const bounds = screen.getPrimaryDisplay().bounds;
  const x = bounds.x + Math.floor(Math.random() * Math.max(1, bounds.width - alertWidth));
  const y = bounds.y + Math.floor(Math.random() * Math.max(1, bounds.height - alertHeight));

  let slot = alertPool.find((candidate) => !candidate.busy);
  if (!slot) slot = alertPool[alertIndex % alertPool.length];

  if (slot.timer) {
    clearTimeout(slot.timer);
    slot.timer = null;
  }
  if (slot.win.isDestroyed()) return;

  try {
    slot.win.setPosition(x, y, false);
    if (slot.win.webContents.isLoading()) {
      slot.pendingText = alertText;
    } else {
      slot.win.webContents.send('alert:show', alertText);
    }
    slot.win.showInactive();
  } catch {}

  slot.busy = true;
  slot.timer = setTimeout(() => {
    slot.busy = false;
    slot.timer = null;
    try {
      if (!slot.win.isDestroyed()) slot.win.hide();
    } catch {}
  }, 2600);
}

async function startChaos() {
  if (!assetsReady) await initializeAssets();

  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.minimize();
  }

  createBloodOverlay();

  if (assetIndex.images.length) {
    const uniqueImages = shuffleArray(assetIndex.images);
    const totalMemoryGb = os.totalmem() / (1024 ** 3);
    const maximumWindowCount = totalMemoryGb >= 12 ? 16 : (totalMemoryGb >= 6 ? 12 : 8);
    const windowCount = Math.min(uniqueImages.length, maximumWindowCount);
    const selectedImages = uniqueImages.slice(0, windowCount);

    createPhotoWindowsProgressively(selectedImages);
    startPhotoMovement();
    startPhotoImageSwap(assetIndex.images);
  }

  setTimeout(() => {
    createAlertPool();
    setTimeout(() => {
      spawnAlert();
      alertSpawnTimer = setInterval(spawnAlert, 1300);
    }, 350);
  }, 250);
}
ipcMain.handle('get-start-audio', async () => {
  if (!assetsReady) await initializeAssets();
  if (!assetIndex.mainAudio) return null;
  return {
    name: assetIndex.mainAudio.name,
    url: 'app-media://audio/0',
    maxed: Boolean(assetIndex.mainAudio.maxed)
  };
});

ipcMain.handle('get-extra-audios', async () => {
  if (!assetsReady) await initializeAssets();
  return assetIndex.extraAudios || [];
});

ipcMain.handle('start-chaos', async () => {
  if (!chaosStarted) {
    chaosStarted = true;
    startChaos().catch(() => {});
  }
  return true;
});

ipcMain.handle('social:open', async (_event, destination) => {
  if (destination === 'x') {
    await shell.openExternal('https://x.com/GaymerOptimizer');
    return;
  }

  if (destination === 'instagram') {
    await shell.openExternal('https://www.instagram.com/gaymeroptimizer?utm_source=qr&jplx=dGN5anhmZmtoM3Ew');
    return;
  }

  if (destination === 'github') {
    await shell.openExternal('https://github.com/gaymer-optimizer');
    return;
  }

  if (destination === 'heart') {
    if (!assetsReady) await initializeAssets();
    const entry = assetIndex.heartVideo || findVideoByPrefix('heart');
    if (!entry) throw new Error('heart.webm was not found.');
    openVideoWindow(entry);
    return;
  }

  throw new Error('Invalid social destination.');
});

ipcMain.on('quit-app', () => requestQuit());

ipcMain.on('window-controls:minimize', (event) => {
  const targetWindow = BrowserWindow.fromWebContents(event.sender);
  if (targetWindow && !targetWindow.isDestroyed()) targetWindow.minimize();
});

ipcMain.on('window-controls:toggle-maximize', (event) => {
  const targetWindow = BrowserWindow.fromWebContents(event.sender);
  if (!targetWindow || targetWindow.isDestroyed()) return;
  if (targetWindow.isMaximized()) targetWindow.unmaximize();
  else targetWindow.maximize();
});

ipcMain.on('window-controls:close', (event) => {
  const targetWindow = BrowserWindow.fromWebContents(event.sender);
  if (!targetWindow || targetWindow.isDestroyed()) return;
  if (targetWindow === mainWindow) handleCloseAttempt();
  else targetWindow.close();
});

ipcMain.on('alert:close', (event) => {
  const alertWindow = BrowserWindow.fromWebContents(event.sender);
  if (!alertWindow || alertWindow.isDestroyed()) return;
  const slot = alertPool.find((candidate) => candidate.win === alertWindow);
  if (slot) {
    if (slot.timer) {
      clearTimeout(slot.timer);
      slot.timer = null;
    }
    slot.busy = false;
  }
  try { alertWindow.hide(); } catch {}
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  detectAppLanguage();

  registerMediaProtocol();
  initializeAssets().catch(() => {});

  createMainWindow();
});

app.on('will-quit', () => {
  cleanupTimers();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

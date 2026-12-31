(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.GaymerLocales = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const fallbackLanguage = 'en';

  const translations = {
    es: {
      speechLanguage: 'es-ES', htmlLanguage: 'es',
      tagline: 'Apreta el botón para comenzar la optimización.', optimizeButton: 'Optimizar',
      loadingText: 'Cargando…', startingText: 'Aquí vamos… no hay vuelta atrás.',
      minimizeLabel: 'Minimizar', maximizeLabel: 'Maximizar', restoreLabel: 'Restaurar', closeLabel: 'Cerrar',
      supportLabel: 'Apoyar', fullscreenLabel: 'Pantalla grande', laughText: 'JAJAJA',
      chaosTitles: ['NO PUEDES ESCAPAR', 'JAJAJA', 'ERROR 0xDEAD', 'Ayúdame', 'DETENTE', 'UUUUH', 'TE ESTAMOS MIRANDO', 'Demasiado tarde', 'ESTAMOS AQUÍ', 'MIRA ATRÁS'],
      chaosSpeech: ['jajaja', 'no puedes escapar', 'te estoy mirando', 'sorpresa', 'te tengo', 'estás atrapado', 'uh', 'demasiado tarde', 'mira atrás', 'detrás de ti'],
      scareMessages: ['TODOS TE VEN', 'DETRÁS DE TI', 'NO PUEDES ESCAPAR', 'TE ESTAMOS MIRANDO', 'ESTAMOS AQUÍ', 'NO ESTÁS SOLO', 'MIRA ATRÁS', 'YA ES TARDE', 'SAL DE AHÍ', 'TE ENCONTRAMOS'],
      alertTitle: 'Aviso del sistema', alertAccept: 'Aceptar', alertBody: 'Siempre estaremos contigo.',
      dialogTitle: '¿Salir?', dialogMessage: '¿Seguro que querés salir de la optimización?', dialogExit: 'Salir', dialogCancel: 'Cancelar',
      noteFileName: '¡ÁBREME!.txt', notePhrase: 'Siempre estaré.'
    },
    en: {
      speechLanguage: 'en-US', htmlLanguage: 'en',
      tagline: 'Press the button to begin the optimization.', optimizeButton: 'Optimize',
      loadingText: 'Loading…', startingText: 'Here we go… there is no turning back.',
      minimizeLabel: 'Minimize', maximizeLabel: 'Maximize', restoreLabel: 'Restore', closeLabel: 'Close',
      supportLabel: 'Support', fullscreenLabel: 'Full screen', laughText: 'HAHAHA',
      chaosTitles: ['YOU CANNOT ESCAPE', 'HAHAHA', 'ERROR 0xDEAD', 'Help me', 'STOP', 'UUUUH', 'WE ARE WATCHING YOU', 'Too late', 'WE ARE HERE', 'LOOK BEHIND YOU'],
      chaosSpeech: ['hahaha', 'you cannot escape', 'I am watching you', 'surprise', 'I have you', 'you are trapped', 'uh', 'too late', 'look behind you', 'behind you'],
      scareMessages: ['EVERYONE SEES YOU', 'BEHIND YOU', 'YOU CANNOT ESCAPE', 'WE ARE WATCHING YOU', 'WE ARE HERE', 'YOU ARE NOT ALONE', 'LOOK BEHIND YOU', 'IT IS TOO LATE', 'GET OUT OF THERE', 'WE FOUND YOU'],
      alertTitle: 'System alert', alertAccept: 'OK', alertBody: 'We will always be with you.',
      dialogTitle: 'Quit?', dialogMessage: 'Are you sure you want to quit the optimization?', dialogExit: 'Quit', dialogCancel: 'Cancel',
      noteFileName: 'OPEN ME!.txt', notePhrase: 'I will always be here.'
    },
    pt: {
      speechLanguage: 'pt-BR', htmlLanguage: 'pt-BR',
      tagline: 'Pressione o botão para começar a otimização.', optimizeButton: 'Otimizar',
      loadingText: 'Carregando…', startingText: 'Aqui vamos nós… não há volta.',
      minimizeLabel: 'Minimizar', maximizeLabel: 'Maximizar', restoreLabel: 'Restaurar', closeLabel: 'Fechar',
      supportLabel: 'Apoiar', fullscreenLabel: 'Tela cheia', laughText: 'HAHAHA',
      chaosTitles: ['VOCÊ NÃO PODE ESCAPAR', 'HAHAHA', 'ERRO 0xDEAD', 'Me ajude', 'PARE', 'UUUUH', 'ESTAMOS TE OLHANDO', 'Tarde demais', 'ESTAMOS AQUI', 'OLHE PARA TRÁS'],
      chaosSpeech: ['hahaha', 'você não pode escapar', 'estou te olhando', 'surpresa', 'te peguei', 'você está preso', 'uh', 'tarde demais', 'olhe para trás', 'atrás de você'],
      scareMessages: ['TODOS TE VEEM', 'ATRÁS DE VOCÊ', 'VOCÊ NÃO PODE ESCAPAR', 'ESTAMOS TE OLHANDO', 'ESTAMOS AQUI', 'VOCÊ NÃO ESTÁ SOZINHO', 'OLHE PARA TRÁS', 'JÁ É TARDE', 'SAIA DAÍ', 'TE ENCONTRAMOS'],
      alertTitle: 'Aviso do sistema', alertAccept: 'OK', alertBody: 'Sempre estaremos com você.',
      dialogTitle: 'Sair?', dialogMessage: 'Tem certeza de que deseja sair da otimização?', dialogExit: 'Sair', dialogCancel: 'Cancelar',
      noteFileName: 'ABRA-ME!.txt', notePhrase: 'Estarei sempre aqui.'
    },
    fr: {
      speechLanguage: 'fr-FR', htmlLanguage: 'fr',
      tagline: 'Appuie sur le bouton pour commencer l’optimisation.', optimizeButton: 'Optimiser',
      loadingText: 'Chargement…', startingText: 'C’est parti… impossible de revenir en arrière.',
      minimizeLabel: 'Réduire', maximizeLabel: 'Agrandir', restoreLabel: 'Restaurer', closeLabel: 'Fermer',
      supportLabel: 'Soutenir', fullscreenLabel: 'Plein écran', laughText: 'HAHAHA',
      chaosTitles: ['TU NE PEUX PAS T’ÉCHAPPER', 'HAHAHA', 'ERREUR 0xDEAD', 'Aide-moi', 'ARRÊTE', 'UUUUH', 'NOUS TE REGARDONS', 'Trop tard', 'NOUS SOMMES LÀ', 'REGARDE DERRIÈRE TOI'],
      chaosSpeech: ['hahaha', 'tu ne peux pas t’échapper', 'je te regarde', 'surprise', 'je te tiens', 'tu es piégé', 'euh', 'trop tard', 'regarde derrière toi', 'derrière toi'],
      scareMessages: ['TOUT LE MONDE TE VOIT', 'DERRIÈRE TOI', 'TU NE PEUX PAS T’ÉCHAPPER', 'NOUS TE REGARDONS', 'NOUS SOMMES LÀ', 'TU N’ES PAS SEUL', 'REGARDE DERRIÈRE TOI', 'IL EST TROP TARD', 'SORS DE LÀ', 'NOUS T’AVONS TROUVÉ'],
      alertTitle: 'Avis système', alertAccept: 'OK', alertBody: 'Nous serons toujours avec toi.',
      dialogTitle: 'Quitter ?', dialogMessage: 'Veux-tu vraiment quitter l’optimisation ?', dialogExit: 'Quitter', dialogCancel: 'Annuler',
      noteFileName: 'OUVRE-MOI!.txt', notePhrase: 'Je serai toujours là.'
    },
    de: {
      speechLanguage: 'de-DE', htmlLanguage: 'de',
      tagline: 'Drücke den Knopf, um die Optimierung zu starten.', optimizeButton: 'Optimieren',
      loadingText: 'Wird geladen…', startingText: 'Los geht’s… es gibt kein Zurück.',
      minimizeLabel: 'Minimieren', maximizeLabel: 'Maximieren', restoreLabel: 'Wiederherstellen', closeLabel: 'Schließen',
      supportLabel: 'Unterstützen', fullscreenLabel: 'Vollbild', laughText: 'HAHAHA',
      chaosTitles: ['DU KANNST NICHT ENTKOMMEN', 'HAHAHA', 'FEHLER 0xDEAD', 'Hilf mir', 'HALT', 'UUUUH', 'WIR BEOBACHTEN DICH', 'Zu spät', 'WIR SIND HIER', 'SCHAU HINTER DICH'],
      chaosSpeech: ['hahaha', 'du kannst nicht entkommen', 'ich beobachte dich', 'Überraschung', 'ich hab dich', 'du bist gefangen', 'uh', 'zu spät', 'schau hinter dich', 'hinter dir'],
      scareMessages: ['ALLE SEHEN DICH', 'HINTER DIR', 'DU KANNST NICHT ENTKOMMEN', 'WIR BEOBACHTEN DICH', 'WIR SIND HIER', 'DU BIST NICHT ALLEIN', 'SCHAU HINTER DICH', 'ES IST ZU SPÄT', 'GEH DA RAUS', 'WIR HABEN DICH GEFUNDEN'],
      alertTitle: 'Systemhinweis', alertAccept: 'OK', alertBody: 'Wir sind immer bei dir.',
      dialogTitle: 'Beenden?', dialogMessage: 'Willst du die Optimierung wirklich beenden?', dialogExit: 'Beenden', dialogCancel: 'Abbrechen',
      noteFileName: 'ÖFFNE MICH!.txt', notePhrase: 'Ich werde immer hier sein.'
    },
    it: {
      speechLanguage: 'it-IT', htmlLanguage: 'it',
      tagline: 'Premi il pulsante per iniziare l’ottimizzazione.', optimizeButton: 'Ottimizza',
      loadingText: 'Caricamento…', startingText: 'Si parte… non si torna più indietro.',
      minimizeLabel: 'Minimizza', maximizeLabel: 'Ingrandisci', restoreLabel: 'Ripristina', closeLabel: 'Chiudi',
      supportLabel: 'Supporta', fullscreenLabel: 'Schermo intero', laughText: 'HAHAHA',
      chaosTitles: ['NON PUOI SCAPPARE', 'HAHAHA', 'ERRORE 0xDEAD', 'Aiutami', 'FERMATI', 'UUUUH', 'TI STIAMO GUARDANDO', 'Troppo tardi', 'SIAMO QUI', 'GUARDA DIETRO'],
      chaosSpeech: ['hahaha', 'non puoi scappare', 'ti sto guardando', 'sorpresa', 'ti ho preso', 'sei in trappola', 'uh', 'troppo tardi', 'guarda dietro', 'dietro di te'],
      scareMessages: ['TUTTI TI VEDONO', 'DIETRO DI TE', 'NON PUOI SCAPPARE', 'TI STIAMO GUARDANDO', 'SIAMO QUI', 'NON SEI SOLO', 'GUARDA DIETRO', 'È TROPPO TARDI', 'ESCI DA LÌ', 'TI ABBIAMO TROVATO'],
      alertTitle: 'Avviso di sistema', alertAccept: 'OK', alertBody: 'Saremo sempre con te.',
      dialogTitle: 'Uscire?', dialogMessage: 'Vuoi davvero uscire dall’ottimizzazione?', dialogExit: 'Esci', dialogCancel: 'Annulla',
      noteFileName: 'APRIMI!.txt', notePhrase: 'Sarò sempre qui.'
    },
    ru: {
      speechLanguage: 'ru-RU', htmlLanguage: 'ru',
      tagline: 'Нажми кнопку, чтобы начать оптимизацию.', optimizeButton: 'Оптимизировать',
      loadingText: 'Загрузка…', startingText: 'Поехали… пути назад нет.',
      minimizeLabel: 'Свернуть', maximizeLabel: 'Развернуть', restoreLabel: 'Восстановить', closeLabel: 'Закрыть',
      supportLabel: 'Поддержать', fullscreenLabel: 'Во весь экран', laughText: 'ХАХАХА',
      chaosTitles: ['ТЫ НЕ СМОЖЕШЬ УБЕЖАТЬ', 'ХАХАХА', 'ОШИБКА 0xDEAD', 'Помоги мне', 'ОСТАНОВИСЬ', 'УУУУХ', 'МЫ СМОТРИМ ЗА ТОБОЙ', 'Слишком поздно', 'МЫ ЗДЕСЬ', 'ОГЛЯНИСЬ'],
      chaosSpeech: ['хахаха', 'ты не сможешь убежать', 'я смотрю за тобой', 'сюрприз', 'попался', 'ты в ловушке', 'у', 'слишком поздно', 'оглянись', 'позади тебя'],
      scareMessages: ['ВСЕ ТЕБЯ ВИДЯТ', 'ПОЗАДИ ТЕБЯ', 'ТЫ НЕ СМОЖЕШЬ УБЕЖАТЬ', 'МЫ СМОТРИМ ЗА ТОБОЙ', 'МЫ ЗДЕСЬ', 'ТЫ НЕ ОДИН', 'ОГЛЯНИСЬ', 'УЖЕ ПОЗДНО', 'ВЫХОДИ ОТТУДА', 'МЫ НАШЛИ ТЕБЯ'],
      alertTitle: 'Системное уведомление', alertAccept: 'ОК', alertBody: 'Мы всегда будем с тобой.',
      dialogTitle: 'Выйти?', dialogMessage: 'Точно хочешь выйти из оптимизации?', dialogExit: 'Выйти', dialogCancel: 'Отмена',
      noteFileName: 'ОТКРОЙ МЕНЯ!.txt', notePhrase: 'Я всегда буду здесь.'
    },
    ja: {
      speechLanguage: 'ja-JP', htmlLanguage: 'ja',
      tagline: 'ボタンを押して最適化を始めよう。', optimizeButton: '最適化',
      loadingText: '読み込み中…', startingText: 'さあ始まるよ…もう後戻りはできない。',
      minimizeLabel: '最小化', maximizeLabel: '最大化', restoreLabel: '元に戻す', closeLabel: '閉じる',
      supportLabel: '応援する', fullscreenLabel: '全画面', laughText: 'ハハハハ',
      chaosTitles: ['逃げられない', 'ハハハハ', 'エラー 0xDEAD', '助けて', 'やめて', 'ウウウウ', '見ているぞ', 'もう遅い', 'ここにいる', '後ろを見て'],
      chaosSpeech: ['ハハハハ', '逃げられない', '見ているぞ', 'サプライズ', '捕まえた', '閉じ込めた', 'う', 'もう遅い', '後ろを見て', '後ろにいる'],
      scareMessages: ['みんなが見ている', '後ろにいる', '逃げられない', '見ているぞ', 'ここにいる', '一人じゃない', '後ろを見て', 'もう遅い', '出てこい', '見つけた'],
      alertTitle: 'システム通知', alertAccept: 'OK', alertBody: 'ずっとそばにいるよ。',
      dialogTitle: '終了する？', dialogMessage: '本当に最適化を終了する？', dialogExit: '終了', dialogCancel: 'キャンセル',
      noteFileName: '開けて!.txt', notePhrase: 'ずっとここにいるよ。'
    },
    zh: {
      speechLanguage: 'zh-CN', htmlLanguage: 'zh-CN',
      tagline: '按下按钮开始优化。', optimizeButton: '优化',
      loadingText: '加载中…', startingText: '开始了……没有回头路。',
      minimizeLabel: '最小化', maximizeLabel: '最大化', restoreLabel: '还原', closeLabel: '关闭',
      supportLabel: '支持', fullscreenLabel: '全屏', laughText: '哈哈哈',
      chaosTitles: ['你逃不掉', '哈哈哈', '错误 0xDEAD', '救救我', '停下', '呜呜呜', '我们正在看着你', '太晚了', '我们在这里', '看看身后'],
      chaosSpeech: ['哈哈哈', '你逃不掉', '我在看着你', '惊喜', '抓到你了', '你被困住了', '呃', '太晚了', '看看身后', '在你身后'],
      scareMessages: ['所有人都在看你', '在你身后', '你逃不掉', '我们正在看着你', '我们在这里', '你不是一个人', '看看身后', '已经太晚了', '出来吧', '我们找到你了'],
      alertTitle: '系统通知', alertAccept: '确定', alertBody: '我们会一直陪着你。',
      dialogTitle: '退出？', dialogMessage: '确定要退出优化吗？', dialogExit: '退出', dialogCancel: '取消',
      noteFileName: '打开我!.txt', notePhrase: '我会一直在这里。'
    },
    ko: {
      speechLanguage: 'ko-KR', htmlLanguage: 'ko',
      tagline: '버튼을 눌러 최적화를 시작하세요.', optimizeButton: '최적화',
      loadingText: '불러오는 중…', startingText: '시작합니다… 이제 돌아올 수 없어요.',
      minimizeLabel: '최소화', maximizeLabel: '최대화', restoreLabel: '이전 크기로', closeLabel: '닫기',
      supportLabel: '후원하기', fullscreenLabel: '전체 화면', laughText: '하하하하',
      chaosTitles: ['넌 도망칠 수 없어', '하하하하', '오류 0xDEAD', '살려줘', '멈춰', '우우우우', '지켜보고 있어', '너무 늦었어', '우리는 여기 있어', '뒤를 돌아봐'],
      chaosSpeech: ['하하하하', '넌 도망칠 수 없어', '지켜보고 있어', '깜짝이야', '잡았다', '갇혔어', '어', '너무 늦었어', '뒤를 돌아봐', '네 뒤에 있어'],
      scareMessages: ['모두가 너를 보고 있어', '네 뒤에 있어', '넌 도망칠 수 없어', '지켜보고 있어', '우리는 여기 있어', '혼자가 아니야', '뒤를 돌아봐', '이미 늦었어', '거기서 나와', '너를 찾았어'],
      alertTitle: '시스템 알림', alertAccept: '확인', alertBody: '우리는 항상 너와 함께 있을 거야.',
      dialogTitle: '종료할까요?', dialogMessage: '정말로 최적화를 종료할까요?', dialogExit: '종료', dialogCancel: '취소',
      noteFileName: '열어줘!.txt', notePhrase: '난 항상 여기 있을 거야.'
    }
  };

  function normalizeLanguage(locale) {
    const languageCode = String(locale || '').toLowerCase().split(/[-_]/)[0];
    return Object.prototype.hasOwnProperty.call(translations, languageCode) ? languageCode : fallbackLanguage;
  }

  function getMessages(locale) {
    return translations[normalizeLanguage(locale)];
  }

  return { fallbackLanguage, translations, normalizeLanguage, getMessages };
});

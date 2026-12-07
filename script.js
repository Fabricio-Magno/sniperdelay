// SniperDelay — Interatividade da Landing Page & Simulação de Gameplay

(() => {
  // Estado global sincronizado entre o Mockup do App (Hero) e a Demo de Gameplay
  let currentDelay = 30;
  let isPlaying = true;
  let matchSeconds = 14 * 60 + 32; // 14:32 de partida

  // Elementos do Mockup do App (Hero)
  const appDisplay = document.getElementById('appDisplay');
  const appStatusChip = document.getElementById('appStatusChip');
  const appDelayValue = document.getElementById('appDelayValue');
  const heroPresetBtns = document.querySelectorAll('.preset-btn');

  // Elementos da Demo de Gameplay
  const demoFrame = document.querySelector('.demo-frame');
  const sniperCard = document.getElementById('sniperCard');
  const sniperPill = document.getElementById('sniperPill');
  const sniperOverlay = document.getElementById('sniperOverlay');
  const sniperBadgeIcon = document.getElementById('sniperBadgeIcon');
  const sniperBadgeTitle = document.getElementById('sniperBadgeTitle');
  const sniperBadgeDesc = document.getElementById('sniperBadgeDesc');
  const sniperRadarLabel = document.getElementById('sniperRadarLabel');
  const sniperDelayTag = document.getElementById('sniperDelayTag');
  const sniperStatusText = document.getElementById('sniperStatusText');
  const realStatusText = document.getElementById('realStatusText');
  const realClock = document.getElementById('realClock');
  const sniperClock = document.getElementById('sniperClock');
  const realPlayerDot = document.getElementById('realPlayerDot');
  const sniperGhostDot = document.getElementById('sniperGhostDot');
  const demoChips = document.querySelectorAll('.demo-chip');
  const playToggle = document.getElementById('playToggle');
  const playIcon = document.getElementById('playIcon');
  const playText = document.getElementById('playText');

  // Trajetória tática no minimapa (simula rotação do jogador entre Bombsite A e B)
  const waypoints = [
    { x: 24, y: 26, label: 'Segurando ângulo no Bombsite A' },
    { x: 46, y: 34, label: 'Cruzando o Meio em silêncio' },
    { x: 72, y: 66, label: 'Rotacionando para o Bombsite B' },
    { x: 76, y: 42, label: 'Flanqueando pela lateral do mapa' },
    { x: 52, y: 74, label: 'Preparando clutch no Bombsite B' },
    { x: 30, y: 54, label: 'Recuando para domínio de meio' },
  ];

  let stepIndex = 2;

  function formatClock(totalSeconds) {
    const safe = Math.max(0, totalSeconds);
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function updateRadarPositions() {
    const realPoint = waypoints[stepIndex % waypoints.length];
    realPlayerDot.style.left = `${realPoint.x}%`;
    realPlayerDot.style.top = `${realPoint.y}%`;
    realStatusText.textContent = realPoint.label;

    if (currentDelay === 0) {
      // Sem delay: o sniper vê a posição EXATA em tempo real
      sniperGhostDot.style.left = `${realPoint.x}%`;
      sniperGhostDot.style.top = `${realPoint.y}%`;
      sniperStatusText.textContent = `ALERTA: Sniper vendo "${realPoint.label}"`;
    } else {
      // Com delay: o sniper vê uma posição antiga do histórico
      const offsetSteps = currentDelay >= 60 ? 3 : 2;
      const oldIndex = (stepIndex - offsetSteps + waypoints.length) % waypoints.length;
      const oldPoint = waypoints[oldIndex];
      sniperGhostDot.style.left = `${oldPoint.x}%`;
      sniperGhostDot.style.top = `${oldPoint.y}%`;
      sniperStatusText.textContent = `Tela antiga: ${oldPoint.label}`;
    }
  }

  function updateClocks() {
    realClock.textContent = formatClock(matchSeconds);
    sniperClock.textContent = formatClock(matchSeconds - currentDelay);
  }

  function applyDelayUI(seconds) {
    currentDelay = seconds;
    const isLive = seconds === 0;

    // 1. Atualiza o Mockup do App no Hero
    appDelayValue.textContent = String(seconds);
    appDisplay.classList.toggle('is-live', isLive);
    appStatusChip.textContent = isLive
      ? '● Ao Vivo em Tempo Real'
      : '🛡️ Proteção Anti-Snipe Ativa';

    heroPresetBtns.forEach((btn) => {
      const val = Number(btn.dataset.delay);
      btn.classList.toggle('active', val === seconds);
    });

    // 2. Atualiza os botões da Demo de Gameplay
    demoChips.forEach((chip) => {
      const val = Number(chip.dataset.delay);
      chip.classList.toggle('active', val === seconds);
    });

    // 3. Atualiza a visão do Stream-Sniper na Demo
    sniperCard.classList.toggle('exposed', isLive);
    sniperCard.classList.toggle('protected', !isLive);
    sniperOverlay.classList.toggle('exposed', isLive);
    sniperOverlay.classList.toggle('protected', !isLive);
    sniperGhostDot.classList.toggle('danger', isLive);
    sniperDelayTag.classList.toggle('danger', isLive);

    if (isLive) {
      sniperPill.className = 'feed-pill danger';
      sniperPill.textContent = '⚠ TELA DO SNIPER (SEM DELAY)';
      sniperBadgeIcon.textContent = '🚨';
      sniperBadgeTitle.textContent = 'SUA POSIÇÃO ESTÁ EXPOSTA';
      sniperBadgeDesc.textContent = 'Sem delay, o adversário assiste sua tela em tempo real.';
      sniperRadarLabel.textContent = 'POSIÇÃO EXPOSTA';
      sniperDelayTag.textContent = 'DELAY 0s (EXPOSTO)';
    } else {
      sniperPill.className = 'feed-pill delayed';
      sniperPill.textContent = `🛡️ TELA DO SNIPER (-${seconds}s)`;
      sniperBadgeIcon.textContent = '🛡️';
      sniperBadgeTitle.textContent = 'SNIPER NEUTRALIZADO';
      sniperBadgeDesc.textContent = `Ele vê sua tela de ${seconds}s atrás — você já rotacionou.`;
      sniperRadarLabel.textContent = `ATRASO -${seconds}s`;
      sniperDelayTag.textContent = `DELAY +${seconds}s`;
    }

    updateClocks();
    updateRadarPositions();
  }

  // Eventos nos botões do Hero e da Demo
  heroPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyDelayUI(Number(btn.dataset.delay));
    });
  });

  demoChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      applyDelayUI(Number(chip.dataset.delay));
    });
  });

  // Botão Play / Pause da simulação
  playToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    demoFrame.classList.toggle('demo-paused', !isPlaying);
    playIcon.textContent = isPlaying ? '❚❚' : '▶';
    playText.textContent = isPlaying ? 'Pausar' : 'Retomar';
  });

  // Loop de tempo da partida (1s) e rotação no minimapa (a cada 2.4s)
  setInterval(() => {
    if (!isPlaying) return;
    matchSeconds += 1;
    updateClocks();
  }, 1000);

  setInterval(() => {
    if (!isPlaying) return;
    stepIndex = (stepIndex + 1) % waypoints.length;
    updateRadarPositions();
  }, 2400);

  // Acordeão limpo para o FAQ (mantém apenas 1 item aberto por vez)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.removeAttribute('open');
        });
      }
    });
  });

  // Inicializa com 30s (Recomendado)
  applyDelayUI(30);
})();

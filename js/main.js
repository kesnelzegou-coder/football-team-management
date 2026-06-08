// Main JavaScript file for the football team management site.
// This file handles dynamic content, search filters, charts, and interactions.

const players = [
  { image: 'images/bulama.jpg', name: 'Bulama', jersey: 9, position: 'Forward', weight: ' 70kg', height: ' 1.70m', goals: 12, assists: 4, minutes: 2400, cards: { yellow: 1, red: 0 }, finishing: 79, speed: 81, dribbling: 78, positioningStat: 84, bigMatchPerformance: 83, chanceCreation: 81, decisionMaking: 80 },
  { image: 'images/Elmiri.jpg', name: 'El Miri', jersey: 19, position: 'Winger', weight: ' 67kg', height: ' 1.68m', goals: 8, assists: 4, minutes: 1850, cards: { yellow: 4, red: 0 }, finishing: 79, speed: 73, dribbling: 79, positioningStat: 79, bigMatchPerformance: 80, chanceCreation: 75, decisionMaking: 74 },
  { image: 'images/yassine.jpg', name: 'Yassine', jersey: 5, position: 'Defender', weight: ' 83kg', height: ' 1.74m', goals: 4, assists: 3, minutes: 1700, cards: { yellow: 3, red: 0 }, tackles: 81, interceptions: 83, aerial: 86, positioning: 84, leadership: 80, passingQuality: 75, discipline: 87 },
  { image: 'images/Gil.jpg', name: 'Gil', jersey: 98, position: 'Goalkeeper', weight: ' 60kg',height: ' 1.60m', goals: 0, assists: 0, minutes: 1700, cards: { yellow: 0, red: 0 }, decisiveSaves: 79, reflexes: 76, bigMatchPerformance: 80, consistency: 81, penaltySaves: 4, cleanSheets: 1, significantErrors: 4 },
  { image:'images/leibo.jpg',name: 'Lei Bo', jersey: 7, position: 'Attacking Midfielder', weight: ' 64kg', height: ' 1.64m', goals: 2, assists: 2, minutes: 1560, cards:{ yellow: 1, red: 0 }, vision:72, passing: 74, ballControl: 75, creativity: 73, defensiveContribution: 74, tacticalIntelligence: 74, matchInfluence: 72, ballRecovery: 72, longShots: 73 },
  { image: 'images/brahim.jpg', name: 'Brahim', jersey: 11, position: 'Midfielder', weight: ' 74kg',height:' 1.68m', goals: 3, assists: 4, minutes: 1520, cards: { yellow: 2, red:0 }, vision: 79, passing: 80, ballControl: 82, creativity: 79, defensiveContribution: 77, tacticalIntelligence: 81, matchInfluence: 82, ballRecovery: 75, longShots: 74 },
  {image:'images/seyni.jpg',name: 'Seyni', jersey: 6, position: 'Defender Midfielder', weight: ' 78kg', height: ' 1.80m', goals: 2, assists: 3, minutes: 1600, cards: { yellow: 3, red: 0 }, vision: 81, passing: 82, ballControl: 85, creativity: 93, defensiveContribution: 84, tacticalIntelligence: 85, matchInfluence: 92, ballRecovery: 86, longShots: 68 },
  { image:'images/Fuego.jpg',name: 'Fuego', jersey: 12, position: 'Defender Midfielder', weight: ' 77kg',height: ' 1.75m', goals:3, assists: 0, minutes: 2100, cards: { yellow: 2, red: 0 }, vision: 75, passing: 77, ballControl: 77, creativity: 76, defensiveContribution: 80, tacticalIntelligence: 81, matchInfluence: 79, ballRecovery: 78, longShots: 71 },
  { image:'images/NJ.jpg',name: 'NJ', jersey: 10, position: 'Attacking Midfielder', weight: ' 62kg',height: ' 1.69m', goals: 4, assists: 3, minutes: 1700, cards: { yellow: 1, red: 0 }, vision: 75, passing: 74, ballControl: 77, creativity: 76, defensiveContribution: 86, tacticalIntelligence: 75, matchInfluence: 75, ballRecovery: 77, longShots: 74 },
  { image:'images/raoul.jpg',name: 'Raoul', jersey: 4, position: 'Defender', weight: ' 80kg', height: ' 1.65m', goals: 1, assists: 1, minutes: 2100, cards: { yellow: 2, red: 0 }, tackles: 80, interceptions: 81, aerial: 69, positioning: 85, leadership: 82, passingQuality: 79, discipline: 89 },
  { image:'images/m.sow.jpg',name: 'M.Sow', jersey: 8, position: 'Attacking Midfielder', weight: ' 64kg',height: ' 1.64m', goals: 2, assists: 4, minutes: 1300, cards: { yellow: 2, red: 0 }, vision: 78, passing: 75, ballControl: 79, creativity: 79, defensiveContribution: 74, tacticalIntelligence: 76, matchInfluence: 78, ballRecovery: 76, longShots: 70 },
  { image:'images/hamidine.jpg',name: 'Hamidine', jersey: 16, position: 'Winger', weight: ' 74kg', height: ' 1.70m', goals: 4, assists: 3, minutes: 1500, cards: { yellow: 3, red: 0 }, finishing: 78, speed: 77, dribbling: 72, positioningStat: 81, bigMatchPerformance: 80, chanceCreation: 71, decisionMaking: 76 },
  { image:'images/zang.jpg',name: 'Zang', jersey: 23, position: 'Defender', weight: ' 70kg',height: ' 1.85m', goals: 0, assists: 1, minutes: 1800, cards: { yellow: 3, red: 0 }, tackles: 75, interceptions: 71, aerial: 70, positioning: 77, leadership: 76, passingQuality: 71, discipline: 78 },
  { image:'images/Nare.jpg',name: 'Nare', jersey: 45, position: 'Defender', weight: ' 54kg',height: ' 1.60m', goals: 0, assists: 0, minutes: 1700, cards: { yellow: 3, red: 0 }, tackles: 78, interceptions: 76, aerial: 71, positioning: 79, leadership: 78, passingQuality: 70, discipline: 81 },
  { image:'images/magnificent.jpg',name: 'Magnificent', jersey: 17, position: 'Defender Midfielder', weight: ' 76kg',height: ' 1.85m', goals: 2, assists: 6, minutes: 2400, cards: { yellow: 0, red: 0 }, vision: 77, passing: 78, ballControl: 80, creativity: 79, defensiveContribution: 77, tacticalIntelligence: 78, matchInfluence: 81, ballRecovery: 79, longShots: 68},
  { image:'images/joel.jpg',name: 'Joel', jersey: 80, position: 'Winger', weight: ' 75kg', height: ' 1.67m', goals: 1, assists: 1, minutes: 1400, cards: { yellow: 1, red: 0 }, finishing: 72, speed: 76, dribbling: 73, positioningStat: 75, bigMatchPerformance: 79, chanceCreation: 73, decisionMaking: 74 },
  { image: 'images/kesnel.jpg', name: 'Kesnel', jersey: 13, position: 'Goalkeeper', weight: ' 70kg', height: ' 1.74m', goals: 0, assists: 0, minutes: 1500, cards: { yellow: 0, red: 0 }, decisiveSaves: 89, reflexes: 85, bigMatchPerformance: 83, consistency: 87, penaltySaves: 2, cleanSheets: 2, significantErrors: 1 },
  { name: 'Aphiwe', jersey: 1, position: 'Goalkeeper', weight: ' 85kg', height: ' 1.65m', goals: 0, assists: 0, minutes: 1550, cards: { yellow: 0, red: 0 }, decisiveSaves: 73, reflexes: 72, bigMatchPerformance: 72, consistency: 74, penaltySaves: 0, cleanSheets: 1, significantErrors: 6 },
  { image:'images/abduh.jpg',name: 'Abduh', jersey: 40, position: 'Defender', weight: ' 63kg', height: ' 1.64m', goals: 0, assists: 0, minutes: 500, cards: { yellow: 0, red: 0 }, tackles: 71, interceptions: 68, aerial: 70, positioning: 72, leadership: 66, passingQuality: 69, discipline: 86 },
  { name: 'Bigwiz', jersey: 99, position: 'Forward', weight: ' 67kg', height: ' 1.74m', goals: 3, assists: 0, minutes: 1000, cards: { yellow: 3, red: 0 }, finishing: 61, speed: 65, dribbling: 60, positioningStat: 62, bigMatchPerformance: 61, chanceCreation: 71, decisionMaking: 70 },
  { image:'images/Yeabsira.jpg',name: 'Yeabsira ', jersey: 12, position: 'Forward', weight: ' 62kg', height: ' 1.75m', goals: 5, assists: 1, minutes: 1200, cards: { yellow: 1, red: 0 }, finishing: 70, speed: 75, dribbling: 72, positioningStat: 77, bigMatchPerformance: 69, chanceCreation: 76, decisionMaking: 71 },
  { image:'images/bogani.jpg',name: 'Bongani', jersey: 88, position: 'Midfielder', weight: ' 65kg', height: ' 1.65m', goals: 0, assists: 2, minutes: 1200, cards: { yellow: 1, red: 0 }, vision: 71, passing: 75, ballControl: 78, creativity: 71, defensiveContribution: 69, tacticalIntelligence: 70, matchInfluence: 62, ballRecovery: 68, longShots: 62},
];

const staff = [
  { role: 'Head Coach', name: ' Albert Asimo ', major: 'Software Engineering', style: 'High pressing, possession', favoriteTeam: 'Liverpool FC', favoriteCoach: 'Jürgen Klopp', formation: '4-3-3', image: 'images/albert.jpg' },
  { role: 'Assistant Coach', name: 'Azed', major: 'Software Engineering', style: 'Box to box defensive', favoriteTeam: 'Liverpool FC', favoriteCoach: 'Jürgen Klopp', formation: '4-3-3', image: 'images/azed.jpg' },
];

const captain = [
  { role: 'Team Captain', name: 'Fuego', position: 'Defender Midfielder', experience: ' 2 years as captain', favoriteTeam: ' Arsenal FC', philosophy: ' Lead by example, inspire through action.',image: 'images/Fuego.jpg' },
  { role: 'Vice Team Captain', name: 'Brahim', position: 'Midfielder', experience: ' 1 year as captain', favoriteTeam: ' FC Barcelona', philosophy: ' Unity, hard work, and passion drive our success.', image: 'images/brahim2.jpg' },
];
const matchHistory = [
  {opponent: 'NJUPT', date: '2026-04-04T15:00:00', semester: 'Spring 2026', result: '3-0 Lost', location: 'Home', lineup: '3-5-2', summary: 'Fear,mistakes and bad decision-making.' },
  {opponent: 'NANKING INSTITUTE OF ENGINEERING', date: '2026-04-25T15:00:00', semester: 'Spring 2026', result: '1-3 Lost', location: 'Home', lineup: '3-5-2', summary: 'A lot of mistake and poor decision-making.' },
  {opponent: 'LIBERIA TEAM', date: '2026-05-09T15:00:00', semester: 'Spring 2026', result: '2-2 Draw', location: 'Home', lineup: '4-3-3', summary: 'A exhibition match.' },
  { opponent: 'LSBU', date: '2026-05-13T14:00:00', semester: 'Spring 2026', result: '6-1 Win', location: 'Home', lineup: '4-3-3', summary: 'A dominant performance with goals from the forward and midfield.' },
  { opponent: 'NJUPT', date: '2026-05-22T17:00:00', semester: 'Spring 2026', result: '6-0 Win', location: 'Home', lineup: '3-5-2', summary: 'Strong defense held off attacks with one magnificent free kick goal and two delightful goals.' },
  { opponent: 'NUIST', date: '2026-09-05T14:00:00', semester: 'Fall 2026', result: 'Upcoming', location: 'Home', summary: 'A high-energy and first match against a strong team is scheduled to open the semester.' },
  { opponent: 'Forestry', date: '2026-09-19T16:00:00', semester: 'Fall 2026', result: 'Upcoming', location: 'Away', summary: 'A tough away match against a familiar rival is on the schedule.' },
  { opponent: 'CPU', date: '2026-09-19T15:00:00', semester: 'Fall 2026', result: 'Upcoming', location: 'Home', summary: 'A rematch against a team we never play against them.' },
  { opponent: 'Morocco', date: '2026-10-03T15:00:00', semester: 'Fall 2026', result: 'Upcoming', location: 'Home', summary: 'A challenging away match against a strong opponent.' },
];

const schedule = [
  { date: '18/05/2025', time: '6:00 PM', focus: 'Strength training', attendance: 'High', status: 'Planned' },
  { date: '20/05/2025', time: '5:00 PM', focus: 'Recovery session & Small-sided games', attendance: 'Medium', status: 'Recovery' },
  { date: '21/05/2025', time: '6:00 PM', focus: 'Tactical drills & Recovery session', attendance: 'High', status: 'Planned' },
];

const performanceMetrics = [
  { title: 'Goals scored', value: 52, fill: 0.9 },
  { title: 'Assists', value: 37, fill: 0.74 },
  { title: 'Playing time', value: 94, fill: 0.94 },
  { title: 'Discipline', value: 82, fill: 0.82 }
];

const performanceTimeline = [
  { label: 'Cup Win', detail: 'Scored 7 goals across the semifinal and final matches.' },
  { label: 'Strong Defense', detail: 'Held opponents scoreless for four straight games.' },
  { label: 'Top Assist', detail: 'Magnificent recorded 2 assists against rival campus team.' }
];

// Compute an average midfielder score from available midfielder metrics
function midfielderScore(p) {
  const metrics = ['vision','passing','ballControl','creativity','defensiveContribution','tacticalIntelligence','matchInfluence','ballRecovery','longShots'];
  let sum = 0, count = 0;
  metrics.forEach((m) => {
    if (typeof p[m] === 'number') {
      sum += p[m];
      count += 1;
    }
  });
  if (count === 0) {
    // fallback: use goals/assists and minutes to approximate value
    return ((p.goals || 0) * 2) + (p.assists || 0) + ((p.minutes || 0) / 1000);
  }
  return sum / count; // average on same scale as inputs (0-100)
}

// Return top N midfielders (by computed midfielderScore)
function getTopMidfielders(n = 3) {
  const mids = players.filter((p) => p.position && p.position.includes('Midfielder'));
  const scored = mids.map((p) => ({ p, score: midfielderScore(p) }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, n).map((s) => s.p);
}

function defenderScore(p) {
  const metrics = ['tackles','interceptions','aerial','positioning','leadership','passingQuality','discipline'];
  let sum = 0, count = 0;
  metrics.forEach((m) => {
    if (typeof p[m] === 'number') {
      sum += p[m];
      count += 1;
    }
  });
  if (count === 0) {
    return ((p.goals || 0) * 1.5) + ((p.assists || 0) * 1.2) + ((p.minutes || 0) / 1200);
  }
  return sum / count;
}

function getTopDefenders(n = 3) {
  const defs = players.filter((p) => p.position === 'Defender');
  const scored = defs.map((p) => ({ p, score: defenderScore(p) }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, n).map((s) => s.p);
}

function forwardScore(p) {
  const metrics = ['finishing','speed','dribbling','positioningStat','bigMatchPerformance','chanceCreation','decisionMaking'];
  let sum = 0, count = 0;
  metrics.forEach((m) => {
    if (typeof p[m] === 'number') {
      sum += p[m];
      count += 1;
    }
  });
  if (count === 0) {
    return ((p.goals || 0) * 2) + ((p.assists || 0) * 1.3) + ((p.minutes || 0) / 1200);
  }
  return sum / count;
}

function goalkeeperScore(p) {
  const metrics = ['decisiveSaves','reflexes','bigMatchPerformance','consistency','penaltySaves','cleanSheets'];
  let sum = 0, count = 0;
  metrics.forEach((m) => {
    if (typeof p[m] === 'number') {
      sum += p[m];
      count += 1;
    }
  });
  if (count === 0) {
    return ((p.cleanSheets || 0) * 5) - ((p.significantErrors || 0) * 2) + ((p.minutes || 0) / 1200);
  }
  return sum / count;
}

function mvpScore(p) {
  const bonus = ((p.goals || 0) * 1.8) + ((p.assists || 0) * 1.4) + ((p.minutes || 0) / 1200);
  if (!p.position) return bonus;
  if (p.position === 'Goalkeeper') {
    return goalkeeperScore(p) * 0.75 + bonus + ((p.cleanSheets || 0) * 0.4) - ((p.significantErrors || 0) * 1.0);
  }
  if (p.position === 'Defender') {
    return defenderScore(p) * 0.75 + bonus * 0.6 + ((p.discipline || 0) * 0.2);
  }
  if (p.position.includes('Midfielder')) {
    return midfielderScore(p) * 0.75 + bonus * 0.7 + ((p.tacticalIntelligence || 0) * 0.2);
  }
  if (p.position === 'Forward' || p.position === 'Winger') {
    return forwardScore(p) * 0.75 + bonus * 0.8 + ((p.bigMatchPerformance || 0) * 0.2);
  }
  return ((p.goals || 0) + (p.assists || 0)) * 2 + ((p.minutes || 0) / 1200);
}

function getMVPPlayers(n = 3) {
  const scored = players.map((p) => ({ p, score: mvpScore(p) }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, n).map((s) => s.p);
}

function renderTopMidfielders() {
  const container = document.getElementById('topMidfielders');
  if (!container) return;
  const top = getTopMidfielders(3);
  const badges = ['gold', 'silver', 'bronze'];
  container.innerHTML = top.map((p, i) => `
    <li class="midfielder-item">
      <span class="badge ${badges[i] || ''}">${i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
      <span class="mid-name">${p.name}</span>
      <strong class="mid-score">${Math.round(midfielderScore(p))}</strong>
    </li>
  `).join('');
}

function renderTopDefenders() {
  const container = document.getElementById('topDefenders');
  if (!container) return;
  const top = getTopDefenders(3);
  const badges = ['badge-defender-gold', 'badge-defender-silver', 'badge-defender-bronze'];
  const icons = ['🛡️', '🛡', '⚜️'];
  container.innerHTML = top.map((p, i) => `
    <li class="ranking-item">
      <span class="badge ${badges[i] || ''}">${icons[i] || i + 1}</span>
      <span class="ranking-name">${p.name}</span>
      <strong>${Math.round(defenderScore(p))}</strong>
    </li>
  `).join('');
}

const topScorers = players.slice().sort((a, b) => b.goals - a.goals).slice(0, 3);
const topAssists = players.slice().sort((a, b) => b.assists - a.assists).slice(0, 3);
const MostValuablePlayers = players.slice().sort((a, b) => mvpScore(b) - mvpScore(a)).slice(0, 3);

const formatCountdown = (ms) => {
  const total = Math.max(ms, 0);
  const days = Math.floor(total / 86400000);
  const hours = Math.floor((total % 86400000) / 3600000);
  const minutes = Math.floor((total % 3600000) / 60000);
  const seconds = Math.floor((total % 60000) / 1000);
  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
};

function createPlayerCard(player) {
  const initials = player.name.trim().split(' ').filter(Boolean).map((p) => p[0]).join('');
  return `
    <article class="player-card profile-card" data-player-name="${player.name.trim()}">
      <div class="player-name clickable-player" style="cursor: pointer;">
        <div class="player-photo">
          ${player.image ? `<img src="${player.image}" alt="${player.name.trim()} photo"/>` : `<span class="player-avatar">${initials}</span>`}
        </div>
        <div>
          <h3>${player.name.trim()}</h3>
          <p>${player.position} • #${player.jersey}</p>
        </div>
      </div>
      <ul class="player-meta">
        <li><span>Weight</span><strong>${player.weight || 'N/A'}</strong></li>
        <li><span>Height</span><strong>${player.height}</strong></li>
        <li><span>Goals</span><strong>${player.goals}</strong></li>
        <li><span>Assists</span><strong>${player.assists}</strong></li>
        ${player.position === 'Defender' ? `
        <li><span>Tackles</span><strong>${player.tackles || 'N/A'}</strong></li>
        <li><span>Interceptions</span><strong>${player.interceptions || 'N/A'}</strong></li>
        <li><span>Aerial duels</span><strong>${player.aerial || 'N/A'}</strong></li>
        <li><span>Positioning</span><strong>${player.positioning || 'N/A'}</strong></li>
        <li><span>Leadership</span><strong>${player.leadership || 'N/A'}</strong></li>
        <li><span>Passing quality</span><strong>${player.passingQuality || 'N/A'}</strong></li>
        <li><span>Discipline</span><strong>${player.discipline || 'N/A'}</strong></li>
        ` : player.position.includes('Midfielder') ? `
        <li><span>Vision</span><strong>${player.vision || 'N/A'}</strong></li>
        <li><span>Passing</span><strong>${player.passing || 'N/A'}</strong></li>
        <li><span>Ball control</span><strong>${player.ballControl || 'N/A'}</strong></li>
        <li><span>Creativity</span><strong>${player.creativity || 'N/A'}</strong></li>
        <li><span>Defensive contribution</span><strong>${player.defensiveContribution || 'N/A'}</strong></li>
        <li><span>Tactical intelligence</span><strong>${player.tacticalIntelligence || 'N/A'}</strong></li>
        <li><span>Match influence</span><strong>${player.matchInfluence || 'N/A'}</strong></li>
        <li><span>Ball recovery</span><strong>${player.ballRecovery || 'N/A'}</strong></li>
        <li><span>Long shots</span><strong>${player.longShots || 'N/A'}</strong></li>
        ` : player.position === 'Forward' || player.position === 'Winger' ? `
        <li><span>Finishing</span><strong>${player.finishing || 'N/A'}</strong></li>
        <li><span>Speed</span><strong>${player.speed || 'N/A'}</strong></li>
        <li><span>Dribbling</span><strong>${player.dribbling || 'N/A'}</strong></li>
        <li><span>Positioning</span><strong>${player.positioningStat || 'N/A'}</strong></li>
        <li><span>Big match performance</span><strong>${player.bigMatchPerformance || 'N/A'}</strong></li>
        <li><span>Chance creation</span><strong>${player.chanceCreation || 'N/A'}</strong></li>
        <li><span>Decision making</span><strong>${player.decisionMaking || 'N/A'}</strong></li>
        ` : player.position === 'Goalkeeper' ? `
        <li><span>Decisive saves</span><strong>${player.decisiveSaves || 'N/A'}</strong></li>
        <li><span>Reflexes</span><strong>${player.reflexes || 'N/A'}</strong></li>
        <li><span>Big match performance</span><strong>${player.bigMatchPerformance || 'N/A'}</strong></li>
        <li><span>Consistency</span><strong>${player.consistency || 'N/A'}</strong></li>
        <li><span>Penalty saves</span><strong>${player.penaltySaves || 'N/A'}</strong></li>
        <li><span>Clean sheets</span><strong>${player.cleanSheets || 'N/A'}</strong></li>
        <li><span>Significant errors</span><strong>${player.significantErrors || 'N/A'}</strong></li>
        ` : ''}
        <li><span>Cards</span><strong>${player.cards.yellow} Y / ${player.cards.red} R</strong></li>
      </ul>
    </article>
  `;
}

// New enhanced rating and calculation functions
function calculatePlayerRating(player) {
  let rating = 0;
  let count = 0;

  if (player.position === 'Goalkeeper') {
    const gkMetrics = ['decisiveSaves', 'reflexes', 'bigMatchPerformance', 'consistency'];
    gkMetrics.forEach(m => { if (typeof player[m] === 'number') { rating += player[m]; count++; } });
  } else if (player.position === 'Defender' || player.position.includes('Defender') && !player.position.includes('Midfielder')) {
    const defMetrics = ['tackles', 'interceptions', 'aerial', 'positioning', 'leadership'];
    defMetrics.forEach(m => { if (typeof player[m] === 'number') { rating += player[m]; count++; } });
  } else if (player.position.includes('Midfielder')) {
    const midMetrics = ['vision', 'passing', 'ballControl', 'creativity', 'defensiveContribution'];
    midMetrics.forEach(m => { if (typeof player[m] === 'number') { rating += player[m]; count++; } });
  } else if (player.position === 'Forward' || player.position === 'Winger') {
    const fwMetrics = ['finishing', 'speed', 'dribbling', 'bigMatchPerformance'];
    fwMetrics.forEach(m => { if (typeof player[m] === 'number') { rating += player[m]; count++; } });
  }

  if (count === 0) return Math.round(((player.goals || 0) * 5 + (player.assists || 0) * 3) / 10);
  return Math.round(rating / count);
}

function getPerformanceBadge(rating) {
  if (rating >= 90) return { name: 'Elite', color: '#ff9b50' };
  if (rating >= 80) return { name: 'Excellent', color: '#ffb87e' };
  if (rating >= 70) return { name: 'Good', color: '#42f6a9' };
  if (rating >= 60) return { name: 'Average', color: '#a9b6ce' };
  return { name: 'Needs Improvement', color: '#ff5f81' };
}

function getPlayerCategory(position) {
  if (position === 'Goalkeeper') return 'Goalkeepers';
  if (position === 'Defender') return 'Defenders';
  if (position === 'Defender Midfielder') return 'Midfielders';
  if (position === 'Midfielder') return 'Midfielders';
  if (position === 'Attacking Midfielder') return 'Midfielders';
  if (position === 'Winger' || position === 'Forward') return 'Forwards';
  return 'Other';
}

function updateDashboardStats() {
  const totalPlayers = players.length;
  const totalGoals = players.reduce((sum, p) => sum + (p.goals || 0), 0);
  const totalAssists = players.reduce((sum, p) => sum + (p.assists || 0), 0);
  const avgRating = Math.round(players.reduce((sum, p) => sum + calculatePlayerRating(p), 0) / totalPlayers);

  document.getElementById('totalPlayers').textContent = totalPlayers;
  document.getElementById('totalGoals').textContent = totalGoals;
  document.getElementById('totalAssists').textContent = totalAssists;
  document.getElementById('avgRating').textContent = avgRating;

  const dashboardGrid = document.getElementById('dashboardGrid');
  if (!dashboardGrid) return;

  const dashboardData = [
    { label: 'Total Players', value: totalPlayers, icon: '👥' },
    { label: 'Total Goals', value: totalGoals, icon: '⚽' },
    { label: 'Total Assists', value: totalAssists, icon: '🎯' },
    { label: 'Average Rating', value: avgRating, icon: '⭐' }
  ];

  dashboardGrid.innerHTML = dashboardData.map(item => `
    <div class="dashboard-card">
      <div style="font-size: 2rem;">${item.icon}</div>
      <div class="card-label">${item.label}</div>
      <div class="card-value">${item.value}</div>
    </div>
  `).join('');
}

function renderCategories() {
  const container = document.getElementById('categoriesContainer');
  if (!container) return;

  const categories = [
    {
      id: 'goalkeepers',
      title: 'Goalkeepers',
      description: 'Last line of defense. Responsible for preventing goals and commanding the penalty area.',
      role: 'Shot-stopping, distribution, and leadership'
    },
    {
      id: 'defenders',
      title: 'Defenders',
      description: 'Protects the defense line. Tackles opponents and prevents scoring opportunities.',
      role: 'Defensive solidity, positioning, and aerial dominance'
    },
    {
      id: 'midfielders',
      title: 'Midfielders',
      description: 'Controls the middle of the pitch. Connects defense and attack through passing and movement.',
      role: 'Ball retention, distribution, and tactical awareness'
    },
    {
      id: 'forwards',
      title: 'Wingers & Forwards',
      description: 'Creates and finishes scoring opportunities. Primary attacking threats.',
      role: 'Finishing, dribbling, and goal creation'
    }
  ];

  container.innerHTML = categories.map(cat => `
    <div class="category-card">
      <div class="category-header" onclick="toggleCategory('${cat.id}')">
        <h3 class="category-title">${cat.title}</h3>
        <span class="category-toggle" id="toggle-${cat.id}">▼</span>
      </div>
      <div class="category-body" id="category-${cat.id}">
        <p class="category-description">${cat.description}</p>
        <div class="category-role">${cat.role}</div>
        <button class="category-btn" onclick="filterByCategory('${cat.id}')">View Players</button>
      </div>
    </div>
  `).join('');
}

window.toggleCategory = function(categoryId) {
  const body = document.getElementById(`category-${categoryId}`);
  const toggle = document.getElementById(`toggle-${categoryId}`);
  if (body && toggle) {
    body.classList.toggle('expanded');
    toggle.classList.toggle('expanded');
  }
};

window.filterByCategory = function(categoryId) {
  const categoryMap = {
    'goalkeepers': 'Goalkeeper',
    'defenders': 'Defender',
    'midfielders': ['Midfielder', 'Defender Midfielder', 'Attacking Midfielder'],
    'forwards': ['Forward', 'Winger']
  };

  const positions = categoryMap[categoryId];
  const filter = document.getElementById('positionFilter');
  const search = document.getElementById('playerSearch');
  if (!positions) return;

  if (search) search.value = '';
  if (filter) {
    filter.value = Array.isArray(positions) ? 'all' : positions;
  }
  renderPlayersEnhanced(positions, '', 'name');
};

function renderPlayersEnhanced(categoryFilter, searchTerm, sortBy) {
  let filtered = players;

  if (categoryFilter) {
    if (Array.isArray(categoryFilter)) {
      filtered = filtered.filter(p => categoryFilter.includes(p.position));
    } else {
      filtered = filtered.filter(p => p.position === categoryFilter);
    }
  }

  if (searchTerm) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }

  // Sort
  switch(sortBy) {
    case 'jersey': filtered.sort((a, b) => a.jersey - b.jersey); break;
    case 'goals': filtered.sort((a, b) => b.goals - a.goals); break;
    case 'assists': filtered.sort((a, b) => b.assists - a.assists); break;
    case 'rating': filtered.sort((a, b) => calculatePlayerRating(b) - calculatePlayerRating(a)); break;
    default: filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  const grid = document.getElementById('playerGrid');
  if (!grid) return;

  grid.innerHTML = filtered.map(player => {
    const rating = calculatePlayerRating(player);
    const badge = getPerformanceBadge(rating);
    const initials = player.name.trim().split(' ').filter(Boolean).map(p => p[0]).join('');

    return `
      <article class="player-card" onclick="openPlayerModal('${player.name.trim()}')">
          <div class="player-photo">${player.image ? `<img src="${player.image}" alt="${player.name.trim()} photo"/>` : `<span class="player-avatar">${initials}</span>`}</div>
        <div class="player-info">
          <div class="player-name-block">
            <h3>${player.name.trim()}</h3>
            <p class="player-position">${player.position} • #${player.jersey}</p>
          </div>
          <div class="player-stats-mini">
            <div class="stat-item"><span class="label">Goals</span><span class="value">${player.goals}</span></div>
            <div class="stat-item"><span class="label">Assists</span><span class="value">${player.assists}</span></div>
            <div class="stat-item"><span class="label">Height</span><span class="value">${player.height}</span></div>
            <div class="stat-item"><span class="label">Weight</span><span class="value">${player.weight}</span></div>
          </div>
          <div class="player-rating">
            <div class="rating-badge">${rating}</div>
            <div class="rating-info">
              <div class="rating-label">Overall</div>
              <div class="rating-badge-name">${badge.name}</div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderPlayers() {
  const grid = document.getElementById('playerGrid');
  const search = document.getElementById('playerSearch');
  const filter = document.getElementById('positionFilter');
  const sortSelect = document.getElementById('sortSelect');
  if (!grid || !search || !filter || !sortSelect) return;

  const render = () => {
    const term = search.value.trim();
    const position = filter.value;
    const sortBy = sortSelect.value;
    
    let categoryFilter = null;
    if (position !== 'all') {
      categoryFilter = position;
    }

    renderPlayersEnhanced(categoryFilter, term, sortBy);
    updateDashboardStats();
  };

  search.addEventListener('input', render);
  filter.addEventListener('change', render);
  sortSelect.addEventListener('change', render);
  
  render();
  renderCategories();
  updateDashboardStats();
  
  window._renderPlayersRefresh = render;
}

function bindAddPlayerForm() {
  const form = document.getElementById('addPlayerForm');
  const notice = document.getElementById('formNotice');
  if (!form || !notice) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const newPlayer = {
      name: document.getElementById('newPlayerName').value.trim(),
      jersey: parseInt(document.getElementById('newPlayerJersey').value),
      position: document.getElementById('newPlayerPosition').value,
      height: document.getElementById('newPlayerHeight').value,
      weight: document.getElementById('newPlayerWeight').value,
      image: document.getElementById('newPlayerImage') ? document.getElementById('newPlayerImage').value.trim() : undefined,
      goals: parseInt(document.getElementById('newPlayerGoals').value) || 0,
      assists: parseInt(document.getElementById('newPlayerAssists').value) || 0,
      minutes: 0,
      cards: { yellow: 0, red: 0 }
    };

    if (!newPlayer.name || !newPlayer.position) {
      notice.textContent = 'Please fill in all required fields.';
      notice.className = 'notification show error';
      return;
    }

    // Add default stats based on position
    if (newPlayer.position === 'Goalkeeper') {
      newPlayer.decisiveSaves = 0;
      newPlayer.reflexes = 0;
      newPlayer.bigMatchPerformance = 0;
      newPlayer.consistency = 0;
      newPlayer.penaltySaves = 0;
      newPlayer.cleanSheets = 0;
      newPlayer.significantErrors = 0;
    } else if (newPlayer.position === 'Defender') {
      newPlayer.tackles = 0;
      newPlayer.interceptions = 0;
      newPlayer.aerial = 0;
      newPlayer.positioning = 0;
      newPlayer.leadership = 0;
      newPlayer.passingQuality = 0;
      newPlayer.discipline = 0;
    } else if (newPlayer.position.includes('Midfielder')) {
      newPlayer.vision = 0;
      newPlayer.passing = 0;
      newPlayer.ballControl = 0;
      newPlayer.creativity = 0;
      newPlayer.defensiveContribution = 0;
      newPlayer.tacticalIntelligence = 0;
      newPlayer.matchInfluence = 0;
      newPlayer.ballRecovery = 0;
      newPlayer.longShots = 0;
    } else if (newPlayer.position === 'Forward' || newPlayer.position === 'Winger') {
      newPlayer.finishing = 0;
      newPlayer.speed = 0;
      newPlayer.dribbling = 0;
      newPlayer.positioningStat = 0;
      newPlayer.bigMatchPerformance = 0;
      newPlayer.chanceCreation = 0;
      newPlayer.decisionMaking = 0;
    }

    players.push(newPlayer);
    form.reset();
    notice.textContent = `Player ${newPlayer.name} added successfully!`;
    notice.className = 'notification show success';
    
    if (typeof window._renderPlayersRefresh === 'function') {
      window._renderPlayersRefresh();
    }

    setTimeout(() => { notice.className = 'notification'; }, 3000);
  });
}

// Add a player and refresh the players view
function addPlayer(player) {
  if (!player || !player.name) return;
  players.push(player);
  if (typeof window._renderPlayersRefresh === 'function') window._renderPlayersRefresh();
}
window.addPlayer = addPlayer;

function renderStaff() {
  const grid = document.getElementById('staffGrid');
  if (!grid) return;
  grid.innerHTML = staff.map((coach) => {
    const initials = coach.name.trim().split(' ').filter(Boolean).map((p) => p[0]).join('');
    return `
    <article class="profile-card staff-card">
      <div class="player-name">
        <div class="staff-photo">
          ${coach.image ? `<img src="${coach.image}" alt="${coach.name.trim()} photo"/>` : `<span class="staff-avatar">${initials}</span>`}
        </div>
        <div>
          <h3>${coach.name.trim()}</h3>
          <p>${coach.role}</p>
        </div>
      </div>
      <ul class="staff-meta">
        <li><span>Major</span><strong>${coach.major}</strong></li>
        <li><span>Style</span><strong>${coach.style}</strong></li>
        <li><span>Favorite team</span><strong>${coach.favoriteTeam}</strong></li>
        <li><span>Favorite coach</span><strong>${coach.favoriteCoach}</strong></li>
        <li><span>Formation</span><strong>${coach.formation}</strong></li>
      </ul>
    </article>
  `;
  }).join('');
}

function renderCaptain() {
  const grid = document.getElementById('captainProfile');
  if (!grid) return;
  grid.innerHTML = captain.map((captain) => {
    const initials = captain.name.trim().split(' ').filter(Boolean).map((p) => p[0]).join('');
    return `
    <article class="profile-card captain-card">
      <div class="captain-name">
        <div class="staff-photo">
          ${captain.image ? `<img src="${captain.image}" alt="${captain.name.trim()} photo"/>` : `<span class="staff-avatar">${initials}</span>`}
        </div>
        <div>
          <h3>${captain.name.trim()}</h3>
          <p>${captain.position}</p>
          <p>${captain.role}</p>
        </div>
      </div>
      <ul class="captain-meta">
        <li><span>Experience</span><strong>${captain.experience}</strong></li>
        <li><span>Favorite Club</span><strong>${captain.favoriteTeam}</strong></li>
        <li><span>Coaching Philosophy</span><strong>${captain.philosophy}</strong></li>
      </ul>
    </article>
  `;
  }).join('');
}

function renderPerformance() {
  const chartContainer = document.getElementById('performanceCharts');
  const topScorerList = document.getElementById('topScorers');
  const assistsList = document.getElementById('bestAssists');
  const mvpList = document.getElementById('mvpPlayers');
  const defenderList = document.getElementById('topDefenders');
  const historyGrid = document.getElementById('performanceHistory');
  if (!chartContainer || !topScorerList || !assistsList || !mvpList || !defenderList || !historyGrid) return;

  const totalGoals = players.reduce((sum, player) => sum + (player.goals || 0), 0);
  performanceMetrics[0].value = totalGoals;

  chartContainer.innerHTML = performanceMetrics.map((metric) => `
    <article class="chart-card">
      <h3>${metric.title}</h3>
      <div class="bar-wrapper">
        <div class="bar-item">
          <span>Progress</span>
          <strong>${Math.round(metric.fill * 100)}%</strong>
        </div>
        <div class="bar-track"><div class="bar-fill" style="--fill:${metric.fill * 100}%"></div></div>
      </div>
      <p>${metric.value} ${metric.title.toLowerCase()}</p>
    </article>
  `).join('');

  const badgeIcons = {
    scorers: ['🥇', '🥈', '🥉'],
    assists: ['🎯', '🅰️', '⚡'],
    valuable: ['🏆', '🥈', '🥉'],
  };

  const listify = (container, list, measure, type) => {
    const icons = badgeIcons[type] || [];
    container.innerHTML = list.map((player, index) => `
      <li class="ranking-item">
        <span class="badge badge-${type}">${icons[index] || index + 1}</span>
        <span class="ranking-name">${player.name}</span>
        <strong>${measure ? player[measure] : Math.round(mvpScore(player))}</strong>
      </li>
    `).join('');
  };
  listify(topScorerList, topScorers, 'goals', 'scorers');
  listify(assistsList, topAssists, 'assists', 'assists');
  listify(mvpList, getMVPPlayers(3), null, 'valuable');
  renderTopDefenders();

  historyGrid.innerHTML = performanceTimeline.map((item) => `
    <article class="history-card">
      <h3>${item.label}</h3>
      <p>${item.detail}</p>
    </article>
  `).join('');

  // render top midfielders if the container exists
  try {
    renderTopMidfielders();
  } catch (e) {
    // fail silently if DOM not ready
    // console.warn('renderTopMidfielders failed', e);
  }
}

function updateTrainingSummary() {
  const countEl = document.getElementById('weeklySessionCount');
  if (countEl) countEl.textContent = `${schedule.length} sessions`;
}

function renderSchedule() {
  const tbody = document.getElementById('scheduleBody');
  if (!tbody) return;

  const visibleSessions = schedule.slice(-5);

  tbody.innerHTML = visibleSessions.map((session) => `
    <tr>
      <td>${session.date || session.day}</td>
      <td>${session.time}</td>
      <td>${session.focus}</td>
      <td>${session.attendance}</td>
      <td>${session.status}</td>
    </tr>
  `).join('');

  updateTrainingSummary();
}

function bindTrainingForm() {
  const form = document.getElementById('sessionForm');
  const notice = document.getElementById('trainingNotice');
  if (!form || !notice) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const date = document.getElementById('sessionDate').value.trim();
    const time = document.getElementById('sessionTime').value.trim();
    const focus = document.getElementById('sessionFocus').value.trim();
    const attendance = document.getElementById('sessionAttendance').value;
    const status = document.getElementById('sessionStatus').value;

    if (!date || !time || !focus) {
      notice.textContent = 'Please fill in every field to add a new session.';
      notice.className = 'notification show';
      return;
    }

    schedule.push({ date, time, focus, attendance, status });
    renderSchedule();
    form.reset();
    notice.textContent = 'Training session added successfully.';
    notice.className = 'notification show success';
    setTimeout(() => { notice.className = 'notification'; }, 3000);
  });
}

function renderMatches() {
  const grid = document.getElementById('matchGrid');
  const search = document.getElementById('matchSearch');
  const semester = document.getElementById('semesterFilter');
  if (!grid || !search || !semester) return;

  const render = () => {
    const term = search.value.trim().toLowerCase();
    const sem = semester.value;
    const params = new URLSearchParams(window.location.search);
    const view = params.get('view');
    const now = new Date();

    let filtered = matchHistory.filter((match) => {
      const matchName = match.opponent.toLowerCase().includes(term);
      const matchSemester = sem === 'all' || match.semester === sem;
      return matchName && matchSemester;
    });

    // If page was opened with ?view=upcoming, only show upcoming matches
    if (view === 'upcoming') {
      filtered = filtered.filter((match) => {
        const d = new Date(match.date);
        return match.result === 'Upcoming' || d > now;
      });
    }
    // Update calendar filter indicator
    const indicator = document.getElementById('calendarFilterIndicator');
    if (indicator) {
      if (view === 'upcoming') {
        indicator.textContent = 'Showing upcoming matches';
        indicator.classList.add('active');
      } else if (sem && sem !== 'all') {
        indicator.textContent = `Showing: ${sem}`;
        indicator.classList.add('active');
      } else {
        indicator.textContent = '';
        indicator.classList.remove('active');
      }
    }
    grid.innerHTML = filtered.map((match) => {
      const matchDate = new Date(match.date);
      const countdown = match.result === 'Upcoming' ? formatCountdown(matchDate - new Date()) : 'Finished';
      return `
        <article class="match-card" data-date="${match.date}">
          <h3>${match.opponent}</h3>
          <p>${match.semester} • ${match.location}</p>
          <span class="match-status">${match.result}</span>
          <div class="match-countdown">${countdown}</div>
          <ul class="match-details">
            <li><span>Date</span><strong>${matchDate.toLocaleDateString()} ${matchDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong></li>
            <li><span>Lineup</span><strong>${match.lineup || 'N/A'}</strong></li>
            <li><span>Summary</span><strong>${match.summary}</strong></li>
          </ul>
        </article>
      `;
    }).join('');
  };

  search.addEventListener('input', render);
  semester.addEventListener('change', render);
  render();
}

function updateCountdowns() {
  const cards = document.querySelectorAll('.match-card[data-date]');
  cards.forEach((card) => {
    const dateString = card.dataset.date;
    const date = new Date(dateString);
    const countdown = formatCountdown(date - new Date());
    const countEl = card.querySelector('.match-countdown');
    if (countEl) countEl.textContent = countdown;
  });
}

function enableNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => nav.classList.toggle('show'));
}

function enableThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  // Load saved theme preference or detect system preference
  const savedTheme = localStorage.getItem('theme') || 
    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  
  // Apply saved theme
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
  } else {
    document.body.classList.remove('light-mode');
    themeToggle.textContent = '🌙';
  }

  // Toggle theme on button click
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLightMode = document.body.classList.contains('light-mode');
    
    // Update button icon
    themeToggle.textContent = isLightMode ? '☀️' : '🌙';
    
    // Save preference
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
  });
}

function openPlayerModal(playerName) {
  const player = players.find((p) => p.name.trim() === playerName);
  if (!player) return;

  const modal = document.getElementById('playerModal');
  const initials = player.name.trim().split(' ').filter(Boolean).map((p) => p[0]).join('');

  // Update modal content
  document.getElementById('modalAvatar').innerHTML = `<div class="modal-avatar-content">${initials}</div>`;
  document.getElementById('modalPlayerName').textContent = player.name.trim();
  document.getElementById('modalPlayerPosition').textContent = `${player.position} • #${player.jersey}`;

  // Add rating badge
  const rating = calculatePlayerRating(player);
  const badge = getPerformanceBadge(rating);
  const modalRating = document.getElementById('modalRating');
  if (modalRating) {
    modalRating.innerHTML = `<span style="font-size: 0.85rem; background: ${badge.color}22; color: ${badge.color}; padding: 0.35rem 0.75rem; border-radius: 2rem; font-weight: 600;">${badge.name} (${rating}/100)</span>`;
  }

  // Build stats list
  const statsList = document.getElementById('modalStats');
  const statsHTML = `
    <li><span>Weight</span><strong>${player.weight || 'N/A'}</strong></li>
    <li><span>Height</span><strong>${player.height}</strong></li>
    <li><span>Goals</span><strong>${player.goals}</strong></li>
    <li><span>Assists</span><strong>${player.assists}</strong></li>
    ${player.position === 'Defender' ? `
    <li><span>Tackles</span><strong>${player.tackles || 'N/A'}</strong></li>
    <li><span>Interceptions</span><strong>${player.interceptions || 'N/A'}</strong></li>
    <li><span>Aerial duels</span><strong>${player.aerial || 'N/A'}</strong></li>
    <li><span>Positioning</span><strong>${player.positioning || 'N/A'}</strong></li>
    <li><span>Leadership</span><strong>${player.leadership || 'N/A'}</strong></li>
    <li><span>Passing quality</span><strong>${player.passingQuality || 'N/A'}</strong></li>
    <li><span>Discipline</span><strong>${player.discipline || 'N/A'}</strong></li>
    ` : player.position.includes('Midfielder') ? `
    <li><span>Vision</span><strong>${player.vision || 'N/A'}</strong></li>
    <li><span>Passing</span><strong>${player.passing || 'N/A'}</strong></li>
    <li><span>Ball control</span><strong>${player.ballControl || 'N/A'}</strong></li>
    <li><span>Creativity</span><strong>${player.creativity || 'N/A'}</strong></li>
    <li><span>Defensive contribution</span><strong>${player.defensiveContribution || 'N/A'}</strong></li>
    <li><span>Tactical intelligence</span><strong>${player.tacticalIntelligence || 'N/A'}</strong></li>
    <li><span>Match influence</span><strong>${player.matchInfluence || 'N/A'}</strong></li>
    <li><span>Ball recovery</span><strong>${player.ballRecovery || 'N/A'}</strong></li>
    <li><span>Long shots</span><strong>${player.longShots || 'N/A'}</strong></li>
    ` : player.position === 'Forward' || player.position === 'Winger' ? `
    <li><span>Finishing</span><strong>${player.finishing || 'N/A'}</strong></li>
    <li><span>Speed</span><strong>${player.speed || 'N/A'}</strong></li>
    <li><span>Dribbling</span><strong>${player.dribbling || 'N/A'}</strong></li>
    <li><span>Positioning</span><strong>${player.positioningStat || 'N/A'}</strong></li>
    <li><span>Big match performance</span><strong>${player.bigMatchPerformance || 'N/A'}</strong></li>
    <li><span>Chance creation</span><strong>${player.chanceCreation || 'N/A'}</strong></li>
    <li><span>Decision making</span><strong>${player.decisionMaking || 'N/A'}</strong></li>
    ` : player.position === 'Goalkeeper' ? `
    <li><span>Decisive saves</span><strong>${player.decisiveSaves || 'N/A'}</strong></li>
    <li><span>Reflexes</span><strong>${player.reflexes || 'N/A'}</strong></li>
    <li><span>Big match performance</span><strong>${player.bigMatchPerformance || 'N/A'}</strong></li>
    <li><span>Consistency</span><strong>${player.consistency || 'N/A'}</strong></li>
    <li><span>Penalty saves</span><strong>${player.penaltySaves || 'N/A'}</strong></li>
    <li><span>Clean sheets</span><strong>${player.cleanSheets || 'N/A'}</strong></li>
    <li><span>Significant errors</span><strong>${player.significantErrors || 'N/A'}</strong></li>
    ` : ''}
    <li><span>Cards</span><strong>${player.cards.yellow} Y / ${player.cards.red} R</strong></li>
    <li><span>Minutes played</span><strong>${player.minutes}</strong></li>
  `;
  statsList.innerHTML = statsHTML;

  // Show modal
  modal.classList.add('active');
}

function closePlayerModal() {
  const modal = document.getElementById('playerModal');
  if (modal) modal.classList.remove('active');
}

function init() {
  enableThemeToggle();
  enableNavToggle();
  renderPlayers();
  renderStaff();
  renderCaptain();
  renderPerformance();
  renderSchedule();
  bindTrainingForm();
  bindAddPlayerForm();
  renderMatches();
  setInterval(updateCountdowns, 1000);

  // Set up modal close button
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closePlayerModal);
  }

  // Close modal when clicking outside of it
  const modal = document.getElementById('playerModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePlayerModal();
    });
  }
}

window.addEventListener('DOMContentLoaded', init);

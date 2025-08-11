function updateClock() {
  const now = new Date();

  const hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();

  const hourDeg = (hour % 12) * 30 + minute * 0.5;
  const minuteDeg = minute * 6 + second * 0.1;
  const secondDeg = second * 6;

  document.querySelector('.hour').style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
  document.querySelector('.minute').style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
  document.querySelector('.second').style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;

  // Digital time
  document.getElementById('hour-box').textContent = String(hour).padStart(2, '0');
  document.getElementById('minute-box').textContent = String(minute).padStart(2, '0');
  document.getElementById('second-box').textContent = String(second).padStart(2, '0');

  // Date info
  document.getElementById('year').textContent = now.getFullYear();
  document.getElementById('month').textContent = now.toLocaleString('default', { month: 'long' });
  document.getElementById('date').textContent = String(now.getDate()).padStart(2, '0');
  document.getElementById('day').textContent = now.toLocaleString('default', { weekday: 'long' });
}

setInterval(updateClock, 1000);
updateClock();

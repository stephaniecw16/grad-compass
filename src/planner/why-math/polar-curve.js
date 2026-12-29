const petalChoices = [3, 5, 7];
const defaultPetals = 5;

export function polarCurveFigure() {
  return `<figure class="math-curve" aria-labelledby="math-curve-title">
    <figcaption>
      <h3 id="math-curve-title">Draw a Polar Rose</h3>
      <p>Change the multiplier in <var>r</var> = cos(<var>k</var>θ) to change the number of petals.</p>
    </figcaption>
    <canvas id="outcome-curve" width="540" height="320" aria-hidden="true"></canvas>
    <div class="math-curve-controls" role="group" aria-label="Rose Curve Petals">
      ${petalChoices.map((petals) => `<button type="button" data-outcome-petals="${petals}" aria-pressed="${petals === defaultPetals}">${petals} Petals</button>`).join('')}
    </div>
  </figure>`;
}

export function drawPolarCurve(view, petals = defaultPetals) {
  if (!petalChoices.includes(petals)) return;
  const canvas = view.querySelector('#outcome-curve');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = canvas;
  const radius = height * 0.46;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2);

  ctx.strokeStyle = '#ebe0ff2d';
  ctx.lineWidth = 1;
  for (const ring of [0.25, 0.5, 0.75, 1]) {
    ctx.beginPath();
    ctx.arc(0, 0, radius * ring, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-radius * 1.13, 0);
  ctx.lineTo(radius * 1.13, 0);
  ctx.moveTo(0, -radius * 1.06);
  ctx.lineTo(0, radius * 1.06);
  ctx.stroke();

  // An odd-petaled rose completes one trace over 0 ≤ θ ≤ π. The surrounding
  // outlines are scaled and rotated copies of the same curve.
  for (const [offset, scale, color] of [
    [-0.12, 0.78, '#b29dff90'],
    [-0.08, 0.88, '#dc9befbc'],
    [-0.04, 0.94, '#f1abd6cf'],
    [0, 1, '#f7dcfa'],
  ]) {
    ctx.beginPath();
    for (let sample = 0; sample <= 540; sample++) {
      const angle = (sample / 540) * Math.PI;
      const distance = radius * scale * Math.cos(petals * angle);
      const x = distance * Math.cos(angle + offset);
      const y = -distance * Math.sin(angle + offset);
      if (sample === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.55;
    ctx.stroke();
  }
  ctx.restore();

  view.querySelectorAll('[data-outcome-petals]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.outcomePetals) === petals));
  });
}

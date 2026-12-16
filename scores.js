// Shows your best score next to each lecture (saved in this browser only).
document.querySelectorAll("#lectures a").forEach(function (a) {
  try {
    const best = JSON.parse(localStorage.getItem("best:" + new URL(a.href).pathname));
    if (best) a.after(" - best: " + best.score + " / " + best.total);
  } catch (err) {}
});

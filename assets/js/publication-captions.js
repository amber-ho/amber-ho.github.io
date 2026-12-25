const taskPhoto = document.querySelector('.selected-publications img[src*="/think-slow-act-fast.jpg"]');
if (taskPhoto) {
  const caption = document.createElement('figcaption');
  caption.className = 'task-names';
  for (const name of ['Rolling Ball', 'Moving Basket', 'Bouncing Ball']) {
    const label = document.createElement('span');
    label.textContent = name;
    caption.append(label);
  }
  taskPhoto.closest('figure').prepend(caption);
}

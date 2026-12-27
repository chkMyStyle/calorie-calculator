const toolsMenu = document.querySelector('.tools-menu');

document.addEventListener('click', event => {
  if (toolsMenu.open && !toolsMenu.contains(event.target)) toolsMenu.open = false;
});

toolsMenu.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !toolsMenu.open) return;
  toolsMenu.open = false;
  toolsMenu.querySelector('summary').focus();
});

toolsMenu.addEventListener('click', event => {
  if (event.target.closest('a')) toolsMenu.open = false;
});

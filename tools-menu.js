const toolsMenu = document.querySelector('.tools-menu');
const toolsNavigation = toolsMenu.closest('.tools-nav');
const headerActions = document.querySelector('.tools-header-actions');
const mobileSlot = document.querySelector('.tools-mobile-slot');
const narrowScreen = window.matchMedia('(max-width: 600px)');

function positionToolsMenu() {
  toolsMenu.open = false;
  if (narrowScreen.matches) mobileSlot.append(toolsNavigation);
  else headerActions.prepend(toolsNavigation);
}

positionToolsMenu();
narrowScreen.addEventListener('change', positionToolsMenu);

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

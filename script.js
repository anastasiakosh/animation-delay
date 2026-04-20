const layerLight = document.getElementById('layer-light');
const layerMid = document.getElementById('layer-mid');
const layerDark = document.getElementById('layer-dark');

// Порядок от самого верхнего (маленького) к нижнему (большому)
const progressionOrder = [layerDark, layerMid, layerLight];
let activeTimers = [];
let inactiveTimers = [];

function clearAllTimers() {
    activeTimers.forEach(timer => clearTimeout(timer));
    inactiveTimers.forEach(timer => clearTimeout(timer));
    activeTimers = [];
    inactiveTimers = [];
}

function triggerRippleEffect() {
    clearAllTimers();
    // Волна расходится от центрального круга к внешнему
    progressionOrder.forEach((layer, index) => {
        const timer = setTimeout(() => {
            layer.classList.add('active');
        }, index * 150); // Шаг 150мс для плавного перетекания
        activeTimers.push(timer);
    });
}

function resetRippleEffect() {
    clearAllTimers();
    // Волна плавно угасает в том же направлении
    progressionOrder.forEach((layer, index) => {
        const timer = setTimeout(() => {
            layer.classList.remove('active');
        }, index * 120); // Чуть быстрее угасает, чтобы интерфейс казался отзывчивее
        inactiveTimers.push(timer);
    });
}

// Взаимодействие происходит с самым верхним (и визуально передним) слоем
layerDark.addEventListener('mouseenter', triggerRippleEffect);
layerDark.addEventListener('mouseleave', resetRippleEffect);
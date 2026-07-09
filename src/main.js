console.log('#9. JavaScript homework example file')

/*
 * #1
 *
 * Задача: Відстежування кліку на кнопку та виведення повідомлення.
 *
 * Необхідно реалізувати функцію handleButtonClick(buttonId, message),
 * яка:
 * - знаходить кнопку на сторінці за її id;
 * - додає обробник події click;
 * - при кліку на кнопку виводить передане повідомлення в консоль.
 */

function handleButtonClick(buttonId, message) {
  const button = document.getElementById(buttonId)

  if (!button) {
    return
  }

  button.addEventListener('click', function () {
    console.log(message)
  })
}

/*
 * #2
 *
 * Задача: Розробка функції відстеження позиції курсору миші.
 *
 * Необхідно реалізувати функцію trackMousePosition(),
 * яка:
 * - додає обробник події mousemove на document;
 * - отримує координати курсору миші через event.clientX та event.clientY;
 * - виводить координати в консоль у форматі:
 *   Mouse X: 100, Mouse Y: 200
 */

function trackMousePosition() {
  document.addEventListener('mousemove', function (event) {
    console.log(`Mouse X: ${event.clientX}, Mouse Y: ${event.clientY}`)
  })
}

/*
 * #3
 *
 * Задача: Реалізація делегування подій для відстеження кліків
 * на елементах списку.
 *
 * Необхідно реалізувати функцію setupEventDelegation(selector),
 * яка:
 * - знаходить список на сторінці за CSS-селектором;
 * - додає один обробник події click на весь список;
 * - перевіряє, що клік був саме по елементу LI;
 * - виводить текст натиснутого елемента списку в консоль у форматі:
 *   Item clicked: Item 2
 */

function setupEventDelegation(selector) {
  const list = document.querySelector(selector)

  if (!list) {
    return
  }

  list.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') {
      console.log(`Item clicked: ${event.target.textContent.trim()}`)
    }
  })
}

export { handleButtonClick, trackMousePosition, setupEventDelegation }

const inputValue = document.getElementById('input')
const btn = document.getElementById('btn')
const taskContainer = document.querySelector('.task')

btn.addEventListener('click', displayTask)

function displayTask() {
  const inputText = inputValue.value.trim()
  if (inputText === '') {
    alert('Please enter a task..')
    return
  }

  taskContainer.innerHTML += `
    <div class='item-list'>
      <p>${inputText}</p>
      <button><i class="fa-solid fa-trash"></i></button>
    </div>
  `
  inputValue.value = ''
  taskContainer.classList.remove('hidden')
}

taskContainer.addEventListener('click', function (e) {
  const item = e.target.closest('.item-list')
  if (!item) return

  if (e.target.closest('button')) {
    item.remove()

    if (taskContainer.querySelectorAll('.item-list').length === 0) {
      taskContainer.classList.add('hidden')
    }
  } else if (e.target.tagName === 'P') {
    e.target.classList.toggle('completed')
  }
})

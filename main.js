const tracks = [{
        title: 'Music soundtrack',
        url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack.mp3'
    },
    {
        title: 'Music soundtrack instrumental',
        url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack-instrumental.mp3'
    },
]

const rootEl = document.getElementById('root')
const trackHeaderEl = document.createElement('h1')
trackHeaderEl.append('Music soundtrack')
rootEl.append(trackHeaderEl)
const tracksEl = document.createElement('ul')
tracks.forEach((track) => {
    const trackEl = document.createElement('li')
    const trackTitleEl = document.createElement('div')
    trackTitleEl.append(track.title)
    trackEl.append(trackTitleEl)

    const trackPlayerEl = document.createElement('audio')
    trackPlayerEl.controls = true
    trackPlayerEl.src = track.url
    trackEl.append(trackPlayerEl)


    tracksEl.append(trackEl)
})
rootEl.append(tracksEl)

const tasks = [
  { title: "Купить продукты на неделю", isDone: false },
  { title: "Полить цветы", isDone: true },
  { title: "Сходить на тренировку", isDone: false },
]


// const rootEl = document.getElementById('root')
const taskHeaderEl = document.createElement('h1')
taskHeaderEl.append('Tasks list')
rootEl.append(taskHeaderEl)
const tasksEl = document.createElement('ul')
tasks.forEach((task) => {
    const taskEl = document.createElement('li')
    const taskTitleEl = document.createElement('div')
    taskTitleEl.append(task.title)
    taskEl.append(taskTitleEl)

    const taskStatusEL = document.createElement('input')
    taskStatusEL.type = 'checkbox'
    taskStatusEL.checked = task.isDone
    taskEl.append(taskStatusEL)


    tasksEl.append(taskEl)
})
rootEl.append(tasksEl)
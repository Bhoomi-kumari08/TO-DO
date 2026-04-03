document.addEventListener("DOMContentLoaded",()=>{
    const storedtasks =JSON.parse(localStorage.getItem('tasks'));

    if(storedtasks){
        storedtasks.forEach((task)=>tasks.push(task));
        updatetasklist();
        updatestats();
    }
});

let tasks=[];

const savetasks=()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks))
};

const addTask = ()=>{
    const taskInput = document.getElementById('taskInput')
    const text = taskInput.value.trim()

    if(text){
        tasks.push({text:text,completed:false});
        taskInput.value="";
        updatetasklist();
        updatestats();
    }
};

const toggleTaskComplete=(index)=>{
    tasks[index].completed=!tasks[index].completed;
    updatetasklist();
    updatestats();
    savetasks();
};

const deleteTask = (index)=>{
    tasks.splice(index,1);
    updatetasklist();
    updatestats();
    savetasks();
};

const editTask =(index)=>{
    const taskInput=document.getElementById('taskInput');
    taskInput.value=tasks[index].text;

    tasks.splice(index,1);
    updatetasklist();
    updatestats();
    savetasks();
};

const updatestats=()=>{
    const completetasks = tasks.filter(task=> task.completed).length
    const totaltasks = tasks.length
    const progress = (completetasks/totaltasks)*100
    const progressbar=document.getElementById('progress')

    progressbar.style.width=`${progress}%`

    document.getElementById('numbers').innerText=`${completetasks}/${totaltasks}`
    if(tasks.length && completetasks === totaltasks){
        blastconfetti();
    }       
};

const updatetasklist = ()=>{
    const taskList = document.getElementById('task-list')
    taskList.innerHTML= "";

    tasks.forEach((task, index)=>{
        const listItem = document.createElement('li')

        listItem.innerHTML= `
         <div class="taskItem">
              <div class="task ${task.completed ? "Completed" :""}">
                <input type="checkbox" class="checkbox"   ${task.completed ? "Checked": ""}/>
                <p>${task.text}</p>
              </div>
              <div class="icons">
                <img src="./img/edit.png" onclick="editTask(${index})"/>
                <img src="./img/remove.png" onclick="deleteTask(${index})"/>
              </div>
        </div>
        `;
    listItem.addEventListener('change',()=>toggleTaskComplete(index));
        taskList.append(listItem);
    });
};

document.getElementById('newTask').addEventListener('click',function(e){
    e.preventDefault()

    addTask()
})

const blastconfetti=()=>{
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}
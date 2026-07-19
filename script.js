let activities = JSON.parse(localStorage.getItem("activities")) || [];

let chart;


// Add Activity
function addActivity(){

    let exercise = document.getElementById("exercise").value;
    let type = document.getElementById("type").value;
    let minutes = Number(document.getElementById("minutes").value);
    let calories = Number(document.getElementById("calories").value);
    let steps = Number(document.getElementById("steps").value);


    if(exercise === "" || minutes === 0){
        alert("Please enter activity details");
        return;
    }


    let activity = {
        id: Date.now(),
        exercise,
        type,
        minutes,
        calories,
        steps,
        date:new Date().toLocaleDateString()
    };


    activities.push(activity);

    saveData();

    displayActivities();

    updateDashboard();

    clearForm();

}



// Display Activities

function displayActivities(){

    let table = document.getElementById("activityTable");

    table.innerHTML="";


    activities.forEach(activity=>{

        let row = `

        <tr>

        <td>${activity.exercise}</td>

        <td>${activity.type}</td>

        <td>${activity.minutes} min</td>

        <td>${activity.calories}</td>

        <td>${activity.steps}</td>


        <td>

        <button class="delete-btn"
        onclick="deleteActivity(${activity.id})">

        Delete

        </button>

        </td>


        </tr>

        `;


        table.innerHTML += row;

    });


}




// Delete Activity

function deleteActivity(id){

    activities = activities.filter(
        activity => activity.id !== id
    );


    saveData();

    displayActivities();

    updateDashboard();

}



// Update Dashboard

function updateDashboard(){


    let totalSteps = 0;
    let totalCalories = 0;
    let totalMinutes = 0;


    activities.forEach(activity=>{

        totalSteps += activity.steps;

        totalCalories += activity.calories;

        totalMinutes += activity.minutes;

    });



    document.getElementById("totalSteps")
    .innerText = totalSteps;


    document.getElementById("totalCalories")
    .innerText = totalCalories + " kcal";


    document.getElementById("totalMinutes")
    .innerText = totalMinutes + " min";



    // Progress bars

    document.getElementById("stepProgress")
    .value = totalSteps;


    document.getElementById("calorieProgress")
    .value = totalCalories;


    document.getElementById("workoutProgress")
    .value = totalMinutes;



    updateChart();

}



// Save Local Storage

function saveData(){

    localStorage.setItem(
        "activities",
        JSON.stringify(activities)
    );

}



// Clear Form

function clearForm(){

    document.getElementById("exercise").value="";

    document.getElementById("minutes").value="";

    document.getElementById("calories").value="";

    document.getElementById("steps").value="";

}



// Chart

function updateChart(){


    let labels=[];
    let calories=[];


    activities.forEach(activity=>{

        labels.push(activity.exercise);

        calories.push(activity.calories);

    });



    if(chart){
        chart.destroy();
    }



    let ctx=document
    .getElementById("myChart")
    .getContext("2d");



    chart=new Chart(ctx,{

        type:"bar",

        data:{

            labels:labels,

            datasets:[{

                label:"Calories Burned",

                data:calories,

                backgroundColor:"#4facfe",

                borderRadius:10

            }]

        },


        options:{

            responsive:true,

            plugins:{

                legend:{
                    display:true
                }

            }

        }


    });


}



// Load Data When Page Opens

window.onload=function(){

    displayActivities();

    updateDashboard();

};

let myChart;


function updateChart(){

    let labels = [];
    let calories = [];


    activities.forEach(activity => {

        labels.push(activity.exercise);

        calories.push(activity.calories);

    });


    if(myChart){
        myChart.destroy();
    }


    let ctx = document
    .getElementById("fitnessChart")
    .getContext("2d");


    myChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [

                {
                    label: "Calories Burned",

                    data: calories,

                    backgroundColor:[
                        "#4facfe",
                        "#00f2fe",
                        "#667eea",
                        "#764ba2"
                    ],

                    borderRadius:10
                }

            ]

        },


        options: {

            responsive:true,

            plugins: {

                legend:{
                    display:true
                }

            }

        }

    });

}
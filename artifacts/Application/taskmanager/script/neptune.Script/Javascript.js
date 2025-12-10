function addTask(){
    let finalData = {};
    finalData.id = modelSimpleForm.getData().id;

    finalData.TaskName = inSimpleFormTaskName.getValue();
    finalData.Priority = inSimpleFormPriority.getValue();

    var options = {
        data: finalData
    };
 
    apiRestAPIPost(options);
}

function updateTask() {
    let finalData = {};
    finalData.id = modelSimpleForm1.getData().id;

    finalData.TaskName = inSimpleForm1TaskName.getValue();
    finalData.Priority = inSimpleForm1Priority.getValue();

    var options = {
        data: finalData
    };
 
    apiRestAPIUpdate(options);
}

function deleteTask() {
    let idValue = modelSimpleForm1.getData().id;
    apiRestAPIDelete({
        parameters: {
            where: JSON.stringify ({"id" : `${idValue}` })
        }
    });
}

function markAsCompleted() {
    let finalData = {};
    finalData.id = modelSimpleForm1.getData().id;

    finalData.Status = "Completed";

     var options = {
        data: finalData
    };
 
    apiRestAPIUpdate(options);
}

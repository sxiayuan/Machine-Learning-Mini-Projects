var imageClassifier, video, loss, redCount, blueCount
var faceMesh, faces = [];  // difference between var and let, var -> used throught entire code. let -> used only in nearest {}
redCount = blueCount = 0 

let options = { maxfaces: 2, refineLandmarks: false, flipped: false}; 

function preload(){
      faceMesh = ml5.faceMesh(options);

}
function setup(){
 let canvas = createCanvas(640,480); 
    canvas.parent('video');
        video = createCapture(VIDEO);
        
    video.size(640,480);

    video.hide();


    // used to detect faces
    faceMesh.detectStart(video, gotFaces)

    imageClassifier = ml5.imageClassifier('MobileNet', video, function(){
        setupButtons() 
    
    })
}


function setupButtons(){
    buttonA = select('#red')
    buttonB = select('#blue')

    buttonA.mousePressed(function(){
        redCount++
        select('#redCount').html(redCount)
    })
    
    buttonB.mousePressed(function(){
        blueCount++
        select('#blueCount').html(blueCount)
    })

    train = select('#train')
    train.mousePressed(function(){
        classifier.train(function(lossValue){
            if(lossValue){
                loss = lossValue
                select('#info').html('Loss: ' + loss)
            } else{
                select('#info').html('Done Training! Final Loss: ' + loss)
                select('#train').style('display', 'none')
                select('#predict').style('display', 'inline')
            }
        })
    })
    buttonPredict = select('#predict')
    buttonPredict.mousePressed(classify)
}



function gotResults(err, result){
    if (err){
        console.log(err)
        return
    }
    select('body').style('background', result[0].label)
    classify()
}

/*face mesh code*/


/*ensure model is ready before use*/


function gotFaces(results){
    faces = results; 
}

function draw(){
    image(video, 0, 0, width, height)
    for(let i=0; i < faces.length; i++){
        let face = faces[i]; 
        for(let j=0; j<face.keypoints.length;j++){
        let keypoint = face.keypoints[j];
        fill(255, 0, 255);
        noStroke(); 
        circle(keypoint.x, keypoint.y, 5);
        
        }
    }
    
}



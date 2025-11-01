var featureExtractor, classifier, video, loss, redCount, blueCount
redCount = blueCount = 0 

function setup(){
    noCanvas()
    video = createCapture(VIDEO)
    video.parent('video')
    featureExtractor = ml5.featureExtractor('MobileNet')
    classifier = featureExtractor.classification(video, function(){
        setupButtons() 
    })
}

function setupButtons(){
    buttonA = select('#red')
    buttonB = select('#blue')

    buttonA.mousePressed(function(){
        redCount++
        classifier.addImage('red')
        select('#redCount').html(redCount)
    })
    
    buttonB.mousePressed(function(){
        blueCount++
        classifier.addImage('blue')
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

function classify(){
    classifier.classify(gotResults)
}

function gotResults(err, result){
    if (err){
        console.log(err)
        return
    }
    select('body').style('background', result[0].label)
    classify()
}


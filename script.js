function gradeScore(){
    const score = Number (studentScore.value)

 if(score >= 0 && score <50){
    gradeResult.innerHTML = ('Fail')
}
else if(score >= 50 && score <60 ){
    gradeResult.innerHTML = ('Pass')
}
else if(score >=60 &&  score <70){
    gradeResult.innerHTML = ('Satisfactory')
}
else if(score >=70 && score <80){
    gradeResult.innerHTML = ('Good')
}
else if (score >=80 && score <90){
    gradeResult.innerHTML = ('Very Good')
}
else if (score >=90 && score <=100){
    gradeResult.innerHTML = ('Excellent')
}
else {
    gradeResult.innerHTML = ('your score is not in the grading system')
}
}


import { useState } from "react";
import Results from './results'

function Quiz() {
    const questionBank = [

        {
            question: "What is the capital of France?",
            options: ["Berlin", "London", "Paris", "Rome"],
            answer: "Paris",  
        },

        {
            question: "What language is used for web apps?",
            options: ["PHP", "Python", "Javascript", "All"],
            answer: "All",  
        },

        {
            question: "What does JSX stands for?",
            options: ["Javascript XML", "Java Syntax eXtension", "Just a Simple eXample", "None of the above"],
            answer: "Javascript XML",  
        },

    ]

    const initialAnswers = [null, null, null];

    const [userAnswers, setUserAnswers] = useState(initialAnswers);

    const [currentQUestion, setCurrentQuestion] = useState(0);

    const [isQuizFinished, setIsQuizFinished] = useState(false)

    const selectedAnswer = userAnswers[currentQUestion];

    function handleSelectOption(option) {
        const newUserAnswers = [...userAnswers];
        newUserAnswers[currentQUestion] = option;
        setUserAnswers(newUserAnswers);
    }

    function goToNext() {
        if (currentQUestion === questionBank.length - 1) {
            setIsQuizFinished(true)
        }
        else {
        setCurrentQuestion(currentQUestion+1);

        }
    }

    function goToPrev() {
        if (currentQUestion > 0) {
        setCurrentQuestion(currentQUestion-1);

        }

    }

    function restartQuiz() {
        setUserAnswers(initialAnswers);
        setCurrentQuestion(0);
        setIsQuizFinished(false);
        
    }

    if (isQuizFinished) {
        return (
            <Results 
                userAnswers={userAnswers} 
                questionBank={questionBank} 
                restartQuiz={restartQuiz}
            />
        );
    }

    return (
        <div>

            <h2> Question {currentQUestion + 1} </h2>

            <p className="question"> {questionBank[currentQUestion].question} </p>

            {questionBank[currentQUestion].options.map((option) => (
            
            <button className={"option" + (selectedAnswer === option ? " selected" : "")} onClick={() => handleSelectOption(option)}> {option} </button>

            ))}

            <div className="nav-buttons">

                <button onClick={goToPrev} disabled={currentQUestion === 0}>Previous</button>
                <button onClick={goToNext} disabled={!selectedAnswer}>
                    
                    { currentQUestion === questionBank.length - 1 ? "Finish Quiz" : "Next"}
                    
                </button>

            </div>


        </div>

    );

}
export default Quiz;
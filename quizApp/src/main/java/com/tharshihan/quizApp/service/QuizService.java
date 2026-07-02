package com.tharshihan.quizApp.service;

import com.tharshihan.quizApp.model.Question;
import com.tharshihan.quizApp.model.QuestionWrapper;
import com.tharshihan.quizApp.model.Quiz;
import com.tharshihan.quizApp.model.Response;
import com.tharshihan.quizApp.repo.QuestionRepo;
import com.tharshihan.quizApp.repo.QuizRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class QuizService {

    @Autowired
    QuizRepo quizRepo;
    @Autowired
    QuestionRepo questionRepo;


    public ResponseEntity<String> createQuiz(String category, int numQ, String title) {

        List<Question> questions = questionRepo.findRandomQuestionsByCategory(category, numQ);
        Quiz quiz = new Quiz();
        quiz.setTitle(title);
        quiz.setQuestions(questions);
        quizRepo.save(quiz);

        return new ResponseEntity<>("Success", HttpStatus.CREATED);

    }

    public ResponseEntity<List<QuestionWrapper>> getQuizQuestions(Integer id) {
        Optional<Quiz> quiz = quizRepo.findById(id);
        List<Question> questionFromDb = quiz.get().getQuestions();
        List<QuestionWrapper> questionsForUser =new ArrayList<>() ;
        for(Question q :questionFromDb){
            QuestionWrapper qw = new QuestionWrapper(q.getId(),q.getQuestion(),q.getOption1(), q.getOption2(),q.getOption3() );
            questionsForUser.add(qw);
        }
        return new ResponseEntity<>(questionsForUser,HttpStatus.OK);

    }
//
    public ResponseEntity<Integer> calculateResult(Integer id, List<Response> responses) {
        Quiz quiz = quizRepo.findById(id).get();
        List<Question> questions = quiz.getQuestions();
        int score = 0;
        int i = 0;
        for (Response response: responses){
            if (response.getResponse().equals(questions.get(i).getCorrect_answer()))
                score++;

            i++;
        }
        return new ResponseEntity<>(score,HttpStatus.OK);
    }

}

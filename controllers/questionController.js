import cate from "../model/categoryModel.js";
import eQuestion from "../model/questionsModel.js";

export const handlequestion = async (req, res) =>{

   const {competency, question, correct_answer,incorrect_answer,type, category} = await req.body

    try {
        const newQuestion  = {
            competency,
            question,
            correct_answer,
            incorrect_answer,
            type,
            category
        }
        const questions = eQuestion.create(newQuestion)
        res.status(201).json({"message":"question added successfully"})
        
    } catch (error) {
        
        res.status(402).json({"message":error.message})
    }


}


export const getquestion = async(req, res)=>{

    const questions = await eQuestion.find({})
    try {
        questions.map((each)=>{
            console.log(each.question)
        })
        res.status(201).json({"message": `${questions} `})

    } catch (error) {

        res.status(401).json({"message" :error.message})
    }
}

export const getcategory = async(req, res)=>{

const category  = await cate.find({}) 

try {
    
    res.status(300).json({message:category})

} catch (error) {
    
} 
}
import React, { useState } from 'react'

import '../css/exam.css'
import axios from 'axios';

interface Student{
    rollNo:number,
    stuName:string,
    fatherName:string,
    mathsMarks:number,
    engMarks:number,
    drawingMarks:number,
    osMarks:number,
    javaMarks:number
}

export default function ExamResults() {

    const [rollNo,setRollNo] = useState('');
    const [stuData,setStuData] = useState();

    const [studentData,setStudentData] = useState<Student>();

    const getRollNo = (e:FormDataEvent)=>{
        console.log("roolno--->"+e.target.value);
        setRollNo(e.target.value);
    }
    const getResult = ()=>{
        console.log("hello");
        axios.get("http://localhost:8080/jntu/drk/exam/result?rollNo="+rollNo)
        .then(
            (res)=>{
                console.log(res.data);
                setStudentData(res.data);
            }
        );
    }

  return (
    <div  className="result">


<input
onChange={getRollNo}
className="buttonSpace" type="text"  placeholder='enter rollno'/>
<button 
onClick={getResult}
type="button" className="btn btn-primary">Search</button>
{
studentData == null?"":studentData.rollNo == 0?"Incorrect RollNo": 
<div>
    <table className="table">
  <thead>
    <tr>
      <th scope="col">RollNo</th>
      <th scope="col">StudentName</th>
      <th scope="col">FatherName</th>
      <th scope="col">OSMarks</th>
      <th scope="col">MAthsMarks</th>
      <th scope="col">DrawingMarks</th>
      <th scope="col">EnglishMarks</th>
      <th scope="col">JavaMarks</th>
      
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">{studentData?.rollNo}</th>
      <td>{studentData?.stuName}</td>
      <td>{studentData?.fatherName}</td>
      <td>{studentData?.osMarks}</td>
      <th scope="row">{studentData?.mathsMarks}</th>
      <td>{studentData?.drawingMarks}</td>
      <td>{studentData?.engMarks}</td>
      <td>{studentData?.javaMarks}</td>
    </tr>
   
  </tbody>
</table>
</div>
}

    </div>
  )
}

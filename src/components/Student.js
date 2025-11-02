import { useState } from "react";
function Student(){
    let students = [
        {
          id: 1,
          name: "Alice Johnson",
          major: "Computer Science",
          image: "https://example.com/images/alice.jpg",
          gpa: 3.8
        },
        {
          id: 2,
          name: "Bob Williams",
          major: "Electrical Engineering",
          image: "https://example.com/images/bob.jpg",
          gpa: 3.5
        },
        {
          id: 3,
          name: "Charlie Brown",
          major: "Physics",
          image: "https://example.com/images/charlie.jpg",
          gpa: 4.0
        },
        {
          id: 4,
          name: "Diana Miller",
          major: "Biology",
          image: "https://example.com/images/diana.jpg",
          gpa: 3.9
        },
        {
          id: 5,
          name: "Ethan Hunt",
          major: "Political Science",
          image: "https://example.com/images/ethan.jpg",
          gpa: 3.7
        },
        {
          id: 6,
          name: "Fiona Garcia",
          major: "Business Administration",
          image: "https://example.com/images/fiona.jpg",
          gpa: 3.6
        },
        {
          id: 7,
          name: "George Wilson",
          major: "Chemistry",
          image: "https://example.com/images/george.jpg",
          gpa: 3.2
        },
        {
          id: 8,
          name: "Hannah Davis",
          major: "History",
          image: "https://example.com/images/hannah.jpg",
          gpa: 3.9
        },
        {
          id: 9,
          name: "Isaac Clark",
          major: "Mathematics",
          image: "https://example.com/images/isaac.jpg",
          gpa: 3.8
        },
        {
          id: 10,
          name: "Jasmine White",
          major: "Art History",
          image: "https://example.com/images/jasmine.jpg",
          gpa: 3.4
        }
      ];
      // state to track current student index (using useState Hook)
      let [index,setIndex]=useState(0)
      return(
        <div> 
        <h1 className="display-1 text-center text-warning">Student Details</h1>
        <div className="card w-50 mx-auto text-center shadow bg-light">
          <img src={students[index].image} alt="" className="card-img-top"/>
          <div className="card-body  ">
            <h3>{students[index].name}</h3>
            <h4>Major: {students[index].major}</h4>
            <h4>GPA: {students[index].gpa}</h4>
            <button className="btn btn-primary mx-2" onClick={()=>{
              if(index>0){
                setIndex(index-1)
              }
            }}>Previous</button>
            <button className="btn btn-primary mx-2" onClick={()=>{
              if(index<students.length-1){
                setIndex(index+1)
              }
            }}>Next</button>
          </div>
        </div>
        

        </div>
      )
}

export default Student;
        
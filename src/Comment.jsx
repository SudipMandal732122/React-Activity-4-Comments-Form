import { useState } from "react";
import CommentsForm from "./CommentsForm";
import "./Comment.css";

export default function Comment(){
    let [comments,setComments]=useState([
        {
            userName:"@sudip732122",
            remarks:"vey nice!",
            rating:5,
        }
    ]);

    let addNewComment=(newComment)=>{
        setComments((currData)=>{
            return [... currData ,newComment];
        });
    };

    return (
        <>
            <h3>All Comments</h3>
            {comments.map((comment,idx)=>{
                return (
                <div className="comment" key={idx}>
                    <span>{comment.remarks}</span>
                    &nbsp;
                    <span>(Rating: {comment.rating})</span>
                    <p>-{comment.userName}</p>
                </div>
                ); 
            })}
            
            <hr></hr>
            <CommentsForm addNewComment={addNewComment}/>
        </>
    );
}
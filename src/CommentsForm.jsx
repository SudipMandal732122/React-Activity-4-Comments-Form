import { useFormik } from 'formik';

export default function CommentsForm({addNewComment}){

    const validate = values => {
        const errors = {};
        if (!values.userName) {
            errors.userName = "user name can't be empty";
        }
        if (!values.remarks) {
            errors.remarks= "provide a valuable remarks";
        }
        if (!values.rating) {
            errors.rating= "give a rating";
        }else if(values.rating<1){
            errors.rating= "rating should be grater then 0";
        }
        else if(values.rating>5){
            errors.rating= "rating should be less then 6";
        }
 
        return errors;
    };

    const formik = useFormik({
     initialValues: {
       userName: '',
       remarks: '',
       rating: 5,
     },
     validate,
     onSubmit: (values, { resetForm }) => {
            //console.log(values);
            addNewComment(values);
            resetForm(); // Reset the form fields to their initial values
        },
   });

    return(
    <div>
        <h3>Give a Comments!</h3>
        <form onSubmit={formik.handleSubmit}>
            <label htmlFor="userName">User Name: </label>
            <input 
                placeholder="Enter user name" 
                type="text"
                value={formik.values.userName}
                id="userName"
                name="userName"
                onChange={formik.handleChange}
            />
            {formik.errors.userName ? <p style={{color:"red"}}>{formik.errors.userName}</p> : null}
            <br/> <br/>

            <label htmlFor="remarks">Remarks: </label>
            <textarea 
                placeholder="add few remarks"
                value={formik.values.remarks}
                name="remarks"
                id="remarks"
                onChange={formik.handleChange}
            ></textarea>
            {formik.errors.remarks ? <p style={{color:"red"}}>{formik.errors.remarks}</p> : null}
            <br/><br/>

            <label htmlFor="rating">Rating: </label>
            <input 
                placeholder="rating" 
                type="number"
                min={1}
                max={5}
                value={formik.values.rating}
                id="rating"
                name="rating"
                onChange={formik.handleChange}
            />
            {formik.errors.rating ? <p style={{color:"red"}}>{formik.errors.rating}</p> : null}
            <br/><br/>
            
            <button type="submit">Add comments</button>
         </form>
    </div>
    );
}
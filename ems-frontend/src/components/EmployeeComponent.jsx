
import React, { useState, useEffect } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams} from 'react-router-dom';

const EmployeeComponent = () => {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const { id } = useParams();

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });


    const navigator = useNavigate();

    useEffect(() => {

        if (id) {

            // Fetch employee data if id is present
            getEmployee(id).then(response => {
                const employee = response.data;
                setFirstName(employee.firstName);
                setLastName(employee.lastName);
                setEmail(employee.email);
            }).catch(error => {
                console.error(error);
            });
        }

    }, [id])

  function saveOrUpdateEmployee(event) {
    event.preventDefault();
    if (!validateForm()) return;
    const employee = { firstName, lastName, email };
    console.log(employee);
    if(id){
      updateEmployee(id, employee).then((response) => {
          console.log(response.data);
          navigator('/employees')
      }).catch(error =>{
        console.error(error);
      })
    }else{
       createEmployee(employee).then(response => {
      console.log(response.data);
      navigator('/employees');
      }).catch(error =>{
        console.error(error);
      })
    } 
  }

  const handleFirstName = (event) => {
    setFirstName(event.target.value);
  };

  const handleLastName = (event) => {
    setLastName(event.target.value);
  };

  const handleEmail = (event) => {
    setEmail(event.target.value);
  };

  const validateForm = () => {
    let isValid = true;
    const newError = {
      firstName: '',
      lastName: '',
      email: ''
    };

    if (!firstName) {
      newError.firstName = 'First Name is required';
      isValid = false;
    }
    if (!lastName) {
      newError.lastName = 'Last Name is required';
      isValid = false;
    }
    if (!email) {
      newError.email = 'Email is required';
      isValid = false;
    }

    setErrors(newError);
    return isValid;
  };
  function pageTitle(){
    if(id) {
      return  <h2 className='text-center'>Update Employee</h2>;

    }else {
        return <h2 className='text-center'>Add Employee</h2>
    }
  }

  return (
    <div className='container' style={{ maxWidth: '350px', margin: '20px auto' }}>
      {
        pageTitle()
      }
  <form onSubmit={saveOrUpdateEmployee}>
        <div className='card' style={{ padding: '16px' }}>
          <div className='form-group'>
            <label>First Name:</label>
            <input type='text' className='form-control' value={firstName} onChange={handleFirstName} />
            {errors.firstName && <div style={{ color: 'red', fontSize: '12px' }}>{errors.firstName}</div>}
          </div>
          <div className='form-group'>
            <label>Last Name:</label>
            <input type='text' className='form-control' value={lastName} onChange={handleLastName} />
            {errors.lastName && <div style={{ color: 'red', fontSize: '12px' }}>{errors.lastName}</div>}
          </div>
          <div className='form-group'>
            <label>Email:</label>
            <input type='email' className='form-control' value={email} onChange={handleEmail} />
            {errors.email && <div style={{ color: 'red', fontSize: '12px' }}>{errors.email}</div>}
          </div>
          <button type='submit' className='btn btn-success mt-2' onClick={saveOrUpdateEmployee}>Submit</button>

        </div>
      </form>
    </div>
  )
}

export default EmployeeComponent
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import axios from 'axios';
import './App.css'; // Create App.css for styling
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const SchoolProgressChart = () => {
    // Example data for school progress
    const data = {
        labels: ['Passing', 'Failing', 'On Probation'],
        datasets: [
            {
                label: 'School Progress',
                data: [70, 20, 10], // Example percentages
                backgroundColor: ['#4CAF50', '#F44336', '#FFC107'], // Colors for each section
                borderColor: ['#4CAF50', '#F44336', '#FFC107'],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            tooltip: {
                callbacks: {
                    label: (tooltipItem) => {
                        const value = tooltipItem.raw;
                        return `${value}%`;
                    },
                },
            },
        },
    };

    return (
        <div style={{ width: '50%', margin: '0 auto' }}>
            <h2>School Progress</h2>
            <Pie data={data} options={options} />
        </div>
    );
};
const DataList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingStudentId, setEditingStudentId] = useState(null);
    const [editedStudent, setEditedStudent] = useState({});

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await axios.get('http://localhost:3001/api/students');
                setStudents(response.data.data);
            } catch (err) {
                setError('Error fetching student data');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    const handleEdit = (studentId) => {
        setEditingStudentId(studentId);
        const studentToEdit = students.find((student) => student.studentid === studentId);
        setEditedStudent(studentToEdit);
    };

    const handleCancelEdit = () => {
        setEditingStudentId(null);
        setEditedStudent({});
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditedStudent({ ...editedStudent, [name]: value });
    };

    const handleSave = async () => {
        try {
            await axios.put(`http://localhost:3001/api/students/${editingStudentId}`, editedStudent);
            const updatedStudents = students.map((student) =>
                student.studentid === editingStudentId ? editedStudent : student
            );
            setStudents(updatedStudents);
            setEditingStudentId(null);
            setEditedStudent({});
        } catch (err) {
            setError('Error updating student data');
            console.error(err);
        }
    };

    const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this student?")) {
        try {
                await axios.delete(`http://localhost:3001/api/students/${editingStudentId}`);
                setStudents(students.filter(s => s.studentid !== editingStudentId));
                setEditingStudentId(null);
                setEditedStudent({});
        } catch (err) {
            setError('Error deleting student');
            console.error(err);
        }
    }
};

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>Student List</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Date of Birth</th>
                        <th>Gender</th>
                        <th>Email</th>
                        <th>Phone Number</th>
                        <th>Address</th>
                        <th>Enrollment Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.studentid}>
                            <td>{student.studentid}</td>
                            <td>{student.firstname}</td>
                            <td>{student.lastname}</td>
                            <td>{student.date_of_birth}</td>
                            <td>{student.gender}</td>
                            <td>{student.email}</td>
                            <td>{student.phonenumber}</td>
                            <td>{student.address}</td>
                            <td>{student.enrollment_date}</td>
                            <td>
                                {editingStudentId === student.studentid ? (
                                    <>
                                        <button onClick={handleSave}>Save</button>
                                        <button onClick={handleCancelEdit}>Cancel</button>
                                        <button style={{background:"#b91c1c", color:"#fff"}} onClick={handleDelete}>Delete</button>
                                    </>
                                ) : (
                                        <button onClick={() => handleEdit(student.studentid)}>Edit</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {editingStudentId && (
    <div>
                    <h2>Edit Student</h2>
        <label>First Name:</label>
                            <input
            type="text"
            name="firstname"
            value={editedStudent.firstname || ''}
                                onChange={handleInputChange}
        /><br />

        <label>Last Name:</label>
        <input
            type="text"
            name="lastname"
            value={editedStudent.lastname || ''}
            onChange={handleInputChange}
        /><br />

        <label>Date of Birth:</label>
        <input
            type="date"
            name="date_of_birth"
            value={editedStudent.date_of_birth || ''}
            onChange={handleInputChange}
        /><br />

        <label>Gender:</label>
        <input
            type="text"
            name="gender"
            value={editedStudent.gender || ''}
            onChange={handleInputChange}
        /><br />

        <label>Email:</label>
        <input
            type="email"
            name="email"
            value={editedStudent.email || ''}
            onChange={handleInputChange}
        /><br />

        <label>Phone Number:</label>
        <input
            type="text"
            name="phonenumber"
            value={editedStudent.phonenumber || ''}
            onChange={handleInputChange}
        /><br />

        <label>Address:</label>
        <input
            type="text"
            name="address"
            value={editedStudent.address || ''}
            onChange={handleInputChange}
        /><br />

        <label>Enrollment Date:</label>
        <input
            type="date"
            name="enrollment_date"
            value={editedStudent.enrollment_date || ''}
            onChange={handleInputChange}
        /><br />

        <label>Major ID:</label>
        <input
            type="number"
            name="major_id"
            value={editedStudent.major_id || ''}
            onChange={handleInputChange}
        /><br />

                    <button onClick={handleSave}>Save</button>
                    <button onClick={handleCancelEdit}>Cancel</button>
        <button style={{background:"#b91c1c", color:"#fff"}} onClick={handleDelete}>Delete</button>
                </div>
            )}
        </div>
    );
};

const ClassSchedules = () => {
    const [schedules, setSchedules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSchedules = async () => {
            try {
                const response = await axios.get('http://localhost:3001/api/class-schedules');
                setSchedules(response.data.data);
            } catch (err) {
                setError('Error fetching class schedules');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchSchedules();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="error">{error}</p>;

    return (
        <div>
            <h2>Class Schedules</h2>
            <table>
                <thead>
                    <tr>
                        <th>Class</th>
                        <th>Subject</th>
                        <th>Teacher</th>
                        <th>Time</th>
                        <th>Day</th>
                    </tr>
                </thead>
                <tbody>
                    {schedules.map((schedule) => (
                        <tr key={schedule.id}>
                            <td>{schedule.className}</td>
                            <td>{schedule.subject}</td>
                            <td>{schedule.teacher}</td>
                            <td>{schedule.time}</td>
                            <td>{schedule.day}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const AttendanceTracker = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attendance, setAttendance] = useState({});
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10)); // Initialize with today's date
  
    useEffect(() => {
      const fetchStudents = async () => {
        try {
          const response = await axios.get(' http://localhost:3001/api/students');
          if (response.data && response.data.data) {
            setStudents(response.data.data);
            const initialAttendance = {};
            response.data.data.forEach((student) => {
              initialAttendance[student.studentid] = false; // Initialize all as absent
            });
            setAttendance(initialAttendance);
          } else {
            setError('Error: Invalid data format received from the server.');
          }
        } catch (err) {
          setError('Error fetching student data. Please check your network and the API.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
  
      fetchStudents();
    }, []);
  
    const toggleAttendance = (studentId) => {
      setAttendance((prevAttendance) => ({
        ...prevAttendance,
        [studentId]: !prevAttendance[studentId],
      }));
    };
  
    const handleSubmit = async (e) => {
      e.preventDefault();
  
      const attendanceData = Object.entries(attendance).map(([studentid, present]) => ({
        studentid,
        present,
        date: selectedDate, // Include the selected date
      }));
  
      console.log('Submitting Attendance Data:', attendanceData);
  
      try {
        await axios.post(' http://localhost:3001/api/attendance', { attendanceData, date: selectedDate }); // Send date separately
        alert('Attendance submitted successfully!');
      } catch (err) {
        setError('Error submitting attendance: ' + (err.response?.data?.message || err.message));
        console.error('Error submitting attendance:', err);
      }
    };
  
    if (loading) return <p>Loading...</p>;
    if (error) return <p className="error">{error}</p>;
  
    return (
      <div className="attendance-tracker">
        <h2>Attendance Tracker</h2>
  
        {/* Date Picker */}
        <div>
          <label htmlFor="attendanceDate">Select Date:</label>
          <input
            type="date"
            id="attendanceDate"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
  
        <form onSubmit={handleSubmit}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Present</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.studentid}>
                  <td>{student.studentid}</td>
                  <td>{student.firstname} {student.lastname}</td>
                  <td>
                    <input
                      type="checkbox"
                      checked={attendance[student.studentid] || false}
                      onChange={() => toggleAttendance(student.studentid)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="submit">Save Attendance</button>
        </form>
      </div>
    );
  };
const Reports = () => {
    const [studentId, setStudentId] = useState('');
    const [courseId, setCourseId] = useState('');
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFetch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setReport(null);

        try {
            const response = await axios.get('http://localhost:3001/api/grades/', {
                params: { studentId, courseId },
            });

            if (response.data.success && response.data.data) {
                setReport(response.data.data); // Use the returned data directly
            } else {
                setError('No data found for the given student ID and course ID.');
            }
        } catch (err) {
            console.error('Error fetching data:', err);
            setError('Error fetching data. Please check the student ID and course ID.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Student Grade Report</h2>
            <form onSubmit={handleFetch}>
                <label>
                    Student ID:
                    <input
                        type="text"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        required
                    />
                </label>
                <br />
                <label>
                    Course ID:
                    <input
                        type="text"
                        value={courseId}
                        onChange={(e) => setCourseId(e.target.value)}
                        required
                    />
                </label>
                <br />
                <button type="submit">Fetch Report</button>
            </form>

            {loading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}
            {report && (
                <div style={{ marginTop: '20px', padding: '16px', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '400px' }}>
                    <p><strong>Student Name:</strong> {report.studentName}</p>
                    <p><strong>Course Name:</strong> {report.courseName}</p>
                    <p><strong>Grade:</strong> {report.grade}</p>
                </div>
            )}
        </div>
    );
};
const Grades = () => {
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [gradeData, setGradeData] = useState({ studentId: '', courseId: '', grade: '' });
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudentsAndCourses = async () => {
            try {
                const studentResponse = await axios.get('http://localhost:3001/api/students');
                const courseResponse = await axios.get('http://localhost:3001/api/courses');
                setStudents(studentResponse.data.data);
                setCourses(courseResponse.data.data);
            } catch (err) {
                setErrorMessage('Error fetching students or courses');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStudentsAndCourses();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setGradeData({ ...gradeData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3001/api/grades', gradeData);
            if (response.data.success) {
                setSuccessMessage('Grade registered successfully!');
                setErrorMessage('');
                const updatedStudents = students.map(student => {
                    if (student.studentid === gradeData.studentId) {
                        return { ...student, grades: [...(student.grades || []), { courseId: gradeData.courseId, grade: gradeData.grade }] };
                    }
                    return student;
                });
                setStudents(updatedStudents);
                setGradeData({ studentId: '', courseId: '', grade: '' });
            }
        } catch (err) {
            console.error('Error registering grade:', err.message);
            setErrorMessage('Error registering grade. Please try again.');
            setSuccessMessage('');
        }
    };

    if (loading) return <p>Loading students and courses...</p>;

    return (
        <div className="grade-registration">
            <h2>Register Student Grade</h2>
            {successMessage && <p className="success">{successMessage}</p>}
            {errorMessage && <p className="error">{errorMessage}</p>}
            <form onSubmit={handleSubmit}>
                <label>
                    Student:
                    <select
                        name="studentId"
                        value={gradeData.studentId}
                        onChange={handleInputChange}
                        required
                    >
                        <option value="">Select Student</option>
                        {students.length === 0 ? (
                            <option disabled>No students available</option>
                        ) : (
                            students.map((student) => (
                                <option key={student.studentid} value={student.studentid}>
                                    {student.firstname} {student.lastname} (ID: {student.studentid})
                                </option>
                            ))
                        )}
                    </select>
                </label>
                <br />
                <label>
                    Course:
                    <select
                        name="courseId"
                        value={gradeData.courseId}
                        onChange={handleInputChange}
                        required
                    >
                        <option value="">Select Course</option>
                        {courses.length === 0 ? (
                            <option disabled>No courses available</option>
                        ) : (
                            courses.map((course) => (
                                <option key={course.id} value={course.id}>
                                    {course.name}
                                </option>
                            ))
                        )}
                    </select>
                </label>
                <br />
                <label>
                    Grade:
                    <select
                        name="grade"
                        value={gradeData.grade}
                        onChange={handleInputChange}
                        required
                    >
                       <option value="">Select Grade</option>
                       <option value="A+">A+</option>
                       <option value="A">A</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                     <option value="B">B</option>
                    <option value="B-">B-</option>
                    <option value="C+">C+</option>
                      <option value="C">C</option>
                 <option value="F">F</option>
                    </select>
                </label>
                <br />
                <button type="submit">Register Grade</button>
            </form>
        </div>
    );
};

const Dashboard = () => (
    <section className="dashboard">
        <h3>Dashboard</h3>
        <div className="dashboard-image">
           <img src="/R.jpg" alt="School" style={{ width: '100%', height: 'auto', borderRadius: '10px' }} />
        </div>
        <div className="cards">
            <Link to="/data-list" className="card">Data List</Link>
            <Link to="/class-schedules" className="card">ClassSchedules</Link>
            <Link to="/attendance-tracker" className="card">Attendance Tracker</Link>
            <Link to="/reports" className="card">Reports</Link>
            <Link to="/grades" className="card">Grades</Link>
            <Link to="/SchoolProgressChart" className="card">SchoolProgressChart</Link>
        </div>
    </section>
);

// Student Registration Form Component
const Students = () => {
    const [student, setStudent] = useState({
        studentid: '',
        firstname: '',
        lastname: '',
        date_of_birth: '',
        gender: '',
        email: '',
        phonenumber: '',
        address: '',
        enrollment_date: '',
        major_id: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting student data:', student); // Log the payload
    try {
        await axios.post('http://localhost:3001/api/students', student);
        alert('Student registered successfully!');
    } catch (error) {
        console.error('Error registering student:', error);
        alert('Failed to register student.');
    }
};

    return (
        <form onSubmit={handleSubmit}>
            <h2>Student Registration Form</h2>
            <label>
                Student ID:
                <input type="number" name="studentid" value={student.studentid} onChange={handleChange} required />
            </label>
            <br />
            <label>
                First Name:
                <input type="text" name="firstname" value={student.firstname} onChange={handleChange} required />
            </label>
            <br />
            <label>
                Last Name:
                <input type="text" name="lastname" value={student.lastname} onChange={handleChange} required />
            </label>
            <br />
            <label>
                Date of Birth:
                <input type="date" name="date_of_birth" value={student.date_of_birth} onChange={handleChange} required />
            </label>
            <br />
            <label>
                Gender:
                <select name="gender" value={student.gender} onChange={handleChange} required>
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
            </label>
            <br />
            <label>
                Email:
                <input type="email" name="email" value={student.email} onChange={handleChange} required />
            </label>
            <br />
            <label>
                Phone Number:
                <input type="tel" name="phonenumber" value={student.phonenumber} onChange={handleChange} required />
            </label>
            <br />
            <label>
                Address:
<input type="text" name="address" value={student.address} onChange={handleChange} required />            </label>
            <br />
            <label>
                Enrollment Date:
                <input type="date" name="enrollment_date" value={student.enrollment_date} onChange={handleChange} required />
            </label>
            <br />
            <label>
                Major ID:
                <input type="number" name="major_id" value={student.major_id} onChange={handleChange} required />
            </label>
            <br />
            <button type="submit">Register Student</button>
        </form>
    );
};

const Teachers = () => {
    const [course, setCourse] = useState({ name: '', creditHours: '' });
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Handle input changes for course registration
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCourse({ ...course, [name]: value });
    };

    // Handle form submission for course registration
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3001/api/courses', {
                name: course.name,
                creditHours: course.creditHours,
            });
            if (response.data.success) {
                alert('Course added successfully!');
                setSuccessMessage('Course added successfully!');
                setErrorMessage('');
                setCourse({ name: '', creditHours: '' }); // Reset the form
            }
        } catch (err) {
            console.error('Error registering course:', err.message);
            setErrorMessage('Error registering course. Please try again.');
            setSuccessMessage('');
        }
    };

    return (
        <div>
            {/* Course Registration Section */}
            <div className="course-registration">
                <h2>Course Registration</h2>
                {successMessage && <p className="success">{successMessage}</p>}
                {errorMessage && <p className="error">{errorMessage}</p>}

                <form onSubmit={handleSubmit}>
                    <label>
                        Course Name:
                        <input
                            type="text"
                            name="name"
                            value={course.name}
                            onChange={handleInputChange}
                            required
                        />
                    </label>
                    <br />
                    <label>
                        Credit Hours:
                        <input
                            type="number"
                            name="creditHours"
                            value={course.creditHours}
                            onChange={handleInputChange}
                            required
                        />
                    </label>
                    <br />
                    <button type="submit">Register Course</button>
                </form>
            </div>

            {/* Grades Section */}
            {/* You can add more teacher features here */}
        </div>
    );
};

const Parents =  () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

   const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('Sending message:', { name, email, subject, message });

    try {
        const response = await axios.post('http://localhost:3001/api/contact-teacher', {
            name,
            email,
            subject,
            message,
        });

        console.log('Response:', response.data);
    } catch (err) {
        console.error('Error sending message:', err);
    }
};

    return (
        <div>
            <h2>Contact Your Teacher</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Name:
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </label>
                <br />
                <label>
                    Email:
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </label>
                <br />
                <label>
                    Subject:
                    <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                    />
                </label>
                <br />
                <label>
                    Message:
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />
                </label>
                <br />
                <button type="submit">Send Message</button>
            </form>
            {successMessage && <p className="success">{successMessage}</p>}
            {errorMessage && <p className="error">{errorMessage}</p>}
        </div>
    );
};
const Directors = () => {
    const [form, setForm] = useState({
        className: '',
        subject: '',
        teacher: '',
        time: '',
        day: ''
    });
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess('');
        setError('');

        // Validate form fields
        if (!form.className || !form.subject || !form.teacher || !form.time || !form.day) {
            setError('All fields are required.');
            return;
        }

        try {
            console.log('Submitting payload:', form); // Debugging: Log the payload
            const response = await axios.post('http://localhost:3001/api/class-schedules', form);

            if (response.data.success) {
                setSuccess('Class schedule created successfully!');
                setForm({ className: '', subject: '', teacher: '', time: '', day: '' });
            } else {
                setError(response.data.message || 'Failed to create class schedule.');
            }
        } catch (err) {
            console.error('Error creating class schedule:', err);
            setError(err.response?.data?.message || 'Error creating class schedule. Please try again.');
        }
    };

    return (
        <div>
            <h2>Create Class Schedule</h2>
            {success && <p className="success">{success}</p>}
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <label>
                    Class:
                    <input
                        type="text"
                        name="className"
                        value={form.className}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Subject:
                    <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Teacher:
                    <input
                        type="text"
                        name="teacher"
                        value={form.teacher}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Time:
                    <input
                        type="time"
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Day:
                    <select name="day" value={form.day} onChange={handleChange} required>
                        <option value="">Select Day</option>
                        <option value="Monday">Monday</option>
                        <option value="Tuesday">Tuesday</option>
                        <option value="Wednesday">Wednesday</option>
                        <option value="Thursday">Thursday</option>
                        <option value="Friday">Friday</option>
                    </select>
                </label>
                <br />
                <button type="submit">Create Schedule</button>
            </form>
        </div>
    );
};
// SignIn Component
const SignIn = ({ onSignIn }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post('http://localhost:3001/api/auth/signin', {
                username,
                password,
            });

            if (response.data.success) {
                onSignIn();
            } else {
                setError(response.data.message || 'Invalid username or password');
            }
        } catch (error) {
            console.error('Sign In Error:', error);
            setError(error.response?.data?.message || 'Failed to sign in. Please try again.');
        }
    };

    const handleRegister = async (event) => {
        event.preventDefault();

        if (!username || !password) {
            setError('Username and password are required.');
            return;
        }

        try {
            const response = await axios.post('http://localhost:3001/api/auth/register', {
                username,
                password,
            });

            if (response.data.success) {
                alert('Account created successfully! You can now sign in.');
                setIsRegistering(false);
            } else {
                setError(response.data.message || 'Failed to create account.');
            }
        } catch (error) {
            console.error('Registration Error:', error);
            setError(error.response?.data?.message || 'Failed to create account. Please try again.');
        }
    };

    return (
        
        <div>
            {isRegistering ? (
                <form onSubmit={handleRegister}>
                    <h3>Create Account</h3>
                    {error && <p className="error">{error}</p>}
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    /><br />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    /><br />
                    <button type="submit">Create Account</button>
                    <p>
                        Already have an account? <a href="#" onClick={() => setIsRegistering(false)}></a>
                    </p>
                </form>
            ) : (
                <form onSubmit={handleSubmit}>
                    <h3>Sign In</h3>
                    {error && <p className="error">{error}</p>}
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    /><br />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    /><br />
                    <button type="submit">Sign In</button>
                    <p>
                        Don't have an account? <a href="#" onClick={() => setIsRegistering(true)}>Create Account</a>
                    </p>
                </form>
            )}
        </div>
        
    );
};

// Main App Component
const App = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleSignIn = () => {
        setIsAuthenticated(true);
    };

    const handleSignOut = () => {
        setIsAuthenticated(false);
    };

    return (
        <Router>
            <div className="app">
                <header className="header">
                    <nav className="sidebar">
                        <ul>
                            {isAuthenticated ? (
                                <>
                                    <li><Link to="/">Dashboard</Link></li>
                                    <li><Link to="/students">Students</Link></li>
                                    <li><Link to="/teachers">Teachers</Link></li>
                                    <li><Link to="/parents">Parents</Link></li>
                                    <li><Link to="/directors">Directors</Link></li>
                                    <li><button onClick={handleSignOut}>Sign Out</button></li>
                                </>
                            ) : (
                                <li><Link to="/signin">Sign In</Link></li>
                            )}
                        </ul>
                    </nav>
                </header>

                <main className="main-content">
                    <section className="welcome-section">
                        <h2>Welcome To Our School</h2>
                    </section>

                    <Routes>
                        <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/signin" />} />
                        <Route path="/SchoolProgressChart" element={isAuthenticated ? <SchoolProgressChart /> : <Navigate to="/signin" />} />
                        <Route path="/data-list" element={isAuthenticated ? <DataList /> : <Navigate to="/signin" />} />
                        <Route path="/class-schedules" element={isAuthenticated ? <ClassSchedules /> : <Navigate to="/signin" />} />
                        <Route path="/attendance-tracker" element={isAuthenticated ? <AttendanceTracker /> : <Navigate to="/signin" />} />
                        <Route path="/reports" element={isAuthenticated ? <Reports /> : <Navigate to="/signin" />} />
                        <Route path="/grades" element={isAuthenticated ? <Grades /> : <Navigate to="/signin" />} />
                        <Route path="/students" element={isAuthenticated ? <Students /> : <Navigate to="/signin" />} />
                        <Route path="/teachers" element={isAuthenticated ? <Teachers /> : <Navigate to="/signin" />} />
                        <Route path="/parents" element={isAuthenticated ? <Parents /> : <Navigate to="/signin" />} />
                        <Route path="/directors" element={isAuthenticated ? <Directors /> : <Navigate to="/signin" />} />
                        <Route path="/signin" element={isAuthenticated ? <Navigate to="/" /> : <SignIn onSignIn={handleSignIn} />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
};

export default App;

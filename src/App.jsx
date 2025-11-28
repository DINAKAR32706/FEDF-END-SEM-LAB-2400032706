import { useReducer, useState } from 'react';

const initialStudents = [
  { id: 1, name: 'Rahul Sharma', rollNo: 'CS001', status: null },
  { id: 2, name: 'Priya Patel', rollNo: 'CS002', status: null },
  { id: 3, name: 'Amit Kumar', rollNo: 'CS003', status: null },
  { id: 4, name: 'Sneha Reddy', rollNo: 'CS004', status: null },
  { id: 5, name: 'Vikram Singh', rollNo: 'CS005', status: null },
  { id: 6, name: 'Anjali Verma', rollNo: 'CS006', status: null },
  { id: 7, name: 'Rohan Gupta', rollNo: 'CS007', status: null },
  { id: 8, name: 'Kavya Iyer', rollNo: 'CS008', status: null },
  { id: 9, name: 'Arjun Nair', rollNo: 'CS009', status: null },
  { id: 10, name: 'Divya Rao', rollNo: 'CS010', status: null },
];

function attendanceReducer(state, action) {
  switch (action.type) {
    case 'MARK_PRESENT':
      return state.map(student =>
        student.id === action.payload
          ? { ...student, status: 'present' }
          : student
      );
    case 'MARK_ABSENT':
      return state.map(student =>
        student.id === action.payload
          ? { ...student, status: 'absent' }
          : student
      );
    case 'RESET_ALL':
      return initialStudents;
    default:
      return state;
  }
}

export default function AttendanceApp() {
  const [students, dispatch] = useReducer(attendanceReducer, initialStudents);
  const [currentDate] = useState(new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }));

  const handlePresent = (id) => {
    dispatch({ type: 'MARK_PRESENT', payload: id });
  };

  const handleAbsent = (id) => {
    dispatch({ type: 'MARK_ABSENT', payload: id });
  };

  const handleReset = () => {
    dispatch({ type: 'RESET_ALL' });
  };

  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.filter(s => s.status === 'absent').length;
  const unmarkedCount = students.filter(s => s.status === null).length;

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <header style={styles.header}>
          <h1 style={styles.title}>Classroom Attendance System</h1>
          <p style={styles.date}>{currentDate}</p>
        </header>

        <div style={styles.statsBar}>
          <div style={styles.statCard}>
            <span style={styles.statNumber}>{presentCount}</span>
            <span style={styles.statLabel}>Present</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statNumber}>{absentCount}</span>
            <span style={styles.statLabel}>Absent</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statNumber}>{unmarkedCount}</span>
            <span style={styles.statLabel}>Unmarked</span>
          </div>
        </div>

        <div style={styles.attendanceSection}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Mark Attendance</h2>
            <button onClick={handleReset} style={styles.resetButton}>
              Reset All
            </button>
          </div>

          <div style={styles.studentList}>
            {students.map((student) => (
              <div key={student.id} style={styles.studentCard}>
                <div style={styles.studentInfo}>
                  <span style={styles.rollNo}>{student.rollNo}</span>
                  <span style={styles.studentName}>{student.name}</span>
                </div>
                <div style={styles.buttonGroup}>
                  <button
                    onClick={() => handlePresent(student.id)}
                    style={{
                      ...styles.button,
                      ...styles.presentButton,
                      ...(student.status === 'present' ? styles.presentActive : {})
                    }}
                    disabled={student.status === 'present'}
                  >
                    Present
                  </button>
                  <button
                    onClick={() => handleAbsent(student.id)}
                    style={{
                      ...styles.button,
                      ...styles.absentButton,
                      ...(student.status === 'absent' ? styles.absentActive : {})
                    }}
                    disabled={student.status === 'absent'}
                  >
                    Absent
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.summarySection}>
          <h2 style={styles.sectionTitle}>Attendance Summary</h2>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeaderRow}>
                  <th style={styles.tableHeader}>Roll No</th>
                  <th style={styles.tableHeader}>Student Name</th>
                  <th style={styles.tableHeader}>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} style={styles.tableRow}>
                    <td style={styles.tableCell}>{student.rollNo}</td>
                    <td style={styles.tableCell}>{student.name}</td>
                    <td style={styles.tableCell}>
                      <span style={{
                        ...styles.statusBadge,
                        ...(student.status === 'present' ? styles.statusPresent : {}),
                        ...(student.status === 'absent' ? styles.statusAbsent : {}),
                        ...(student.status === null ? styles.statusUnmarked : {})
                      }}>
                        {student.status === 'present' ? 'Present' :
                         student.status === 'absent' ? 'Absent' : 'Not Marked'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <footer style={styles.footer}>
        <p style={styles.footerText}>Made By: G. VAMSI KRISHNA</p>
        <p style={styles.footerText}>ID: 2400030313</p>
        <p style={styles.footerText}>SEC: S-205</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    display: 'flex',
    flexDirection: 'column',
  },
  content: {
    flex: 1,
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '30px 20px',
    width: '100%',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '32px',
    fontWeight: '600',
    color: '#1a202c',
    marginBottom: '8px',
  },
  date: {
    fontSize: '16px',
    color: '#718096',
    margin: '0',
  },
  statsBar: {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '20px 40px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minWidth: '140px',
  },
  statNumber: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: '5px',
  },
  statLabel: {
    fontSize: '14px',
    color: '#718096',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  attendanceSection: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '25px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    marginBottom: '30px',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '15px',
  },
  sectionTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#2d3748',
    margin: '0',
  },
  resetButton: {
    padding: '10px 20px',
    backgroundColor: '#e53e3e',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  studentList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  studentCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#f7fafc',
    borderRadius: '6px',
    border: '1px solid #e2e8f0',
    flexWrap: 'wrap',
    gap: '10px',
  },
  studentInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    flex: '1',
    minWidth: '200px',
  },
  rollNo: {
    fontWeight: '600',
    color: '#4a5568',
    fontSize: '14px',
    minWidth: '60px',
  },
  studentName: {
    fontSize: '16px',
    color: '#2d3748',
    fontWeight: '500',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
  },
  button: {
    padding: '8px 20px',
    border: 'none',
    borderRadius: '5px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s',
    minWidth: '85px',
  },
  presentButton: {
    backgroundColor: '#e6ffed',
    color: '#22543d',
    border: '1px solid #9ae6b4',
  },
  presentActive: {
    backgroundColor: '#48bb78',
    color: 'white',
    cursor: 'not-allowed',
  },
  absentButton: {
    backgroundColor: '#fff5f5',
    color: '#742a2a',
    border: '1px solid #feb2b2',
  },
  absentActive: {
    backgroundColor: '#f56565',
    color: 'white',
    cursor: 'not-allowed',
  },
  summarySection: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '25px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  tableWrapper: {
    overflowX: 'auto',
    marginTop: '20px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeaderRow: {
    backgroundColor: '#edf2f7',
  },
  tableHeader: {
    padding: '12px 15px',
    textAlign: 'left',
    fontSize: '14px',
    fontWeight: '600',
    color: '#4a5568',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    borderBottom: '2px solid #cbd5e0',
  },
  tableRow: {
    borderBottom: '1px solid #e2e8f0',
  },
  tableCell: {
    padding: '12px 15px',
    fontSize: '15px',
    color: '#2d3748',
  },
  statusBadge: {
    padding: '5px 12px',
    borderRadius: '12px',
    fontSize: '13px',
    fontWeight: '500',
    display: 'inline-block',
  },
  statusPresent: {
    backgroundColor: '#c6f6d5',
    color: '#22543d',
  },
  statusAbsent: {
    backgroundColor: '#fed7d7',
    color: '#742a2a',
  },
  statusUnmarked: {
    backgroundColor: '#e2e8f0',
    color: '#4a5568',
  },
  footer: {
    backgroundColor: '#2d3748',
    color: 'white',
    padding: '20px',
    textAlign: 'center',
    marginTop: 'auto',
  },
  footerText: {
    margin: '4px 0',
    fontSize: '14px',
    fontWeight: '400',
  },
};
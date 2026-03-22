import React, { useState, useEffect } from 'react';
import FaceDetector from '../components/FaceDetector';

const Exam = () => {
    // State to keep track of cheating attempts
    const [tabSwitches, setTabSwitches] = useState(0);
    const [score, setScore] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState("");

    // 1. SECURITY FEATURE: Detect Tab Switching
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                setTabSwitches(prev => prev + 1);
                alert("🚨 SECURITY ALERT: You left the exam screen! This incident is being logged.");
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
    }, []);

    // 2. Simple Scoring Logic (Example)
    const handleSubmit = () => {
        if (selectedAnswer === "A") {
            setScore(100);
        } else {
            setScore(0);
        }
        alert("Exam Submitted Successfully!");
    };

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial' }}>
            {/* THIS IS THE AI CAMERA COMPONENT */}
            <FaceDetector />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
                <h2 style={{ color: '#2c3e50' }}>Final Year Examination</h2>
                <div style={{ backgroundColor: '#ffeded', padding: '10px', borderRadius: '5px', color: 'red', fontWeight: 'bold' }}>
                    Tab Switches: {tabSwitches}
                </div>
            </div>

            <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px' }}>
                <p style={{ fontSize: '18px' }}><strong>Question:</strong> What is the primary purpose of Spring Security in a Java Full Stack application?</p>
                
                <div style={{ marginTop: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '10px', cursor: 'pointer' }}>
                        <input type="radio" name="q1" value="A" onChange={(e) => setSelectedAnswer(e.target.value)} /> A) Authentication and Authorization
                    </label>
                    <label style={{ display: 'block', marginBottom: '10px', cursor: 'pointer' }}>
                        <input type="radio" name="q1" value="B" onChange={(e) => setSelectedAnswer(e.target.value)} /> B) Creating Database Tables
                    </label>
                    <label style={{ display: 'block', marginBottom: '10px', cursor: 'pointer' }}>
                        <input type="radio" name="q1" value="C" onChange={(e) => setSelectedAnswer(e.target.value)} /> C) Designing UI Layouts
                    </label>
                </div>
            </div>

            <button 
                onClick={handleSubmit}
                style={{
                    marginTop: '30px',
                    padding: '12px 40px',
                    backgroundColor: '#27ae60',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    fontSize: '16px',
                    cursor: 'pointer'
                }}
            >
                Submit Exam
            </button>

            {score !== null && (
                <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#e8f5e9', borderRadius: '10px', textAlign: 'center' }}>
                    <h3>Your Result: {score}%</h3>
                </div>
            )}
        </div>
    );
};

export default Exam;
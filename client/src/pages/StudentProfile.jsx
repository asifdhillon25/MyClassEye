import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGetStudentByIdQuery, useDeleteStudentMutation } from '../redux/features/students/studentApi ';
import LoadingSpinner from '../pages/common/LoadingSpinner';
import ErrorMessage from '../pages/common/ErrorMessage';

const StudentProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError, error } = useGetStudentByIdQuery(id);
  console.log("Fetched student data:", data);

    const student = data?.data?.student;
  const [deleteStudent] = useDeleteStudentMutation();

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent(id).unwrap();
        navigate('/app/students');
      } catch (err) {
        console.error('Failed to delete student:', err);
      }
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage error={error} />;
  if (!student) return <div>Student not found</div>;

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background p-4 md:p-6 transition-colors duration-200">
      <div className="max-w-6xl mx-auto">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link
            to="/app/students"
            className="inline-flex items-center gap-2 text-light-textSecondary dark:text-dark-textSecondary hover:text-light-textPrimary dark:hover:text-dark-textPrimary transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Students
          </Link>
        </div>

        {/* Profile Header */}
        <div className="bg-light-surface dark:bg-dark-surface rounded-2xl border border-light-border dark:border-dark-border p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-teal to-brand-navy flex items-center justify-center text-white font-bold text-3xl">
                {student.name?.charAt(0) || 'S'}
              </div>
              
              {/* Basic Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h1 className="text-3xl font-bold text-light-textPrimary dark:text-dark-textPrimary">
                    {student.name}
                  </h1>
                  <span className="px-3 py-1.5 bg-light-accentSoft dark:bg-dark-accentSoft text-brand-teal dark:text-brand-teal rounded-lg text-sm font-medium">
                    {student.designation}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-light-textSecondary dark:text-dark-textSecondary">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="font-medium">{student.department}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-light-textSecondary dark:text-dark-textSecondary">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="font-medium">{student.phone}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/students/edit/${student._id}`}
                className="px-4 py-2 bg-light-surfaceMuted dark:bg-dark-surfaceMuted border border-light-border dark:border-dark-border rounded-lg text-light-textPrimary dark:text-dark-textPrimary hover:bg-light-background dark:hover:bg-dark-background transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </Link>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Details Card */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-border dark:border-dark-border p-6">
              <h2 className="text-xl font-semibold text-light-textPrimary dark:text-dark-textPrimary mb-4">
                Student Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-2">Student ID</p>
                  <p className="text-lg font-medium text-light-textPrimary dark:text-dark-textPrimary">
                    {student.studentId || 'Not assigned'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-2">Email Address</p>
                  <p className="text-lg font-medium text-light-textPrimary dark:text-dark-textPrimary">
                    {student.email || 'Not provided'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-2">Date of Birth</p>
                  <p className="text-lg font-medium text-light-textPrimary dark:text-dark-textPrimary">
                    {student.dateOfBirth || 'Not provided'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-2">Enrollment Date</p>
                  <p className="text-lg font-medium text-light-textPrimary dark:text-dark-textPrimary">
                    {student.enrollmentDate || 'Not provided'}
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-border dark:border-dark-border p-6">
              <h2 className="text-xl font-semibold text-light-textPrimary dark:text-dark-textPrimary mb-4">
                Additional Details
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-1">Address</p>
                  <p className="text-light-textPrimary dark:text-dark-textPrimary">
                    {student.address || 'Not provided'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-1">Emergency Contact</p>
                  <p className="text-light-textPrimary dark:text-dark-textPrimary">
                    {student.emergencyContact || 'Not provided'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-1">Notes</p>
                  <p className="text-light-textPrimary dark:text-dark-textPrimary">
                    {student.notes || 'No additional notes'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-light-surface dark:bg-dark-surface rounded-xl border border-light-border dark:border-dark-border p-6">
              <h3 className="font-semibold text-light-textPrimary dark:text-dark-textPrimary mb-4">
                Academic Status
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-1">Current Semester</p>
                  <p className="font-medium text-light-textPrimary dark:text-dark-textPrimary">
                    {student.semester || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-1">CGPA</p>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-light-textPrimary dark:text-dark-textPrimary">
                      {student.cgpa || 'N/A'}
                    </span>
                    {student.cgpa && (
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
                        Active
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-light-surfaceMuted dark:bg-dark-surfaceMuted rounded-xl border border-light-border dark:border-dark-border p-6">
              <h3 className="font-semibold text-light-textPrimary dark:text-dark-textPrimary mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface rounded-lg border border-light-border dark:border-dark-border text-light-textPrimary dark:text-dark-textPrimary hover:bg-light-background dark:hover:bg-dark-background transition-colors flex items-center justify-between">
                  <span>Send Email</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </button>
                <button className="w-full px-4 py-3 bg-light-surface dark:bg-dark-surface rounded-lg border border-light-border dark:border-dark-border text-light-textPrimary dark:text-dark-textPrimary hover:bg-light-background dark:hover:bg-dark-background transition-colors flex items-center justify-between">
                  <span>Print Details</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
import React, { useState, useRef, useEffect } from 'react'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'
import LoadingScreen from '../components/LoadingScreen.jsx'
import PinkLoader from '../../../components/PinkLoader.jsx'

const Home = () => {
    const { loading, generateReport, reports, getReports, deleteReport } = useInterview()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setSelfDescription ] = useState("")
    const [ selectedFile, setSelectedFile ] = useState(null)
    const [ error, setError ] = useState("")
    const [ initialLoading, setInitialLoading ] = useState(true)
    const [ confirmDeleteId, setConfirmDeleteId ] = useState(null)
    const [ deletingId, setDeletingId ] = useState(null)
    const resumeInputRef = useRef(null)

    const navigate = useNavigate()

    useEffect(() => {
        let mounted = true
        getReports().finally(() => {
            if (mounted) setInitialLoading(false)
        })
        return () => {
            mounted = false
        }
    }, [getReports])

    const handleFileChange = (e) => {
        const file = e.target.files?.[0]
        if (file) {
            setSelectedFile(file)
            setError("")
        }
    }

    const handleGenerateReport = async () => {
        setError("")

        if (!jobDescription.trim()) {
            setError("Please enter the target job description.")
            return
        }

        const resumeFile = selectedFile || resumeInputRef.current?.files?.[0]
        if (!resumeFile && !selfDescription.trim()) {
            setError("Please upload a resume or provide a quick self-description.")
            return
        }

        try {
            const data = await generateReport({
                jobDescription: jobDescription.trim(),
                selfDescription: selfDescription.trim(),
                resumeFile
            })

            if (data?._id) {
                navigate(`/interview/${data._id}`)
            } else {
                setError("Failed to generate report. Please try again.")
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to generate interview report. Please try again."
            )
        }
    }

    const handleDeleteReport = async (e, id) => {
        e.stopPropagation()
        setError("")
        setDeletingId(id)
        try {
            await deleteReport(id)
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete interview strategy. Please try again."
            )
        } finally {
            setDeletingId(null)
            setConfirmDeleteId(null)
        }
    }

    if (initialLoading) {
        return <PinkLoader />
    }

    if (loading) {
        return (
            <LoadingScreen
                title="Generating your interview strategy..."
                subtitle="AI is analyzing your resume and job description"
            />
        )
    }

    return (
        <div className='home-page'>
            {/* Page Header */}
            <header className='page-header'>
                <h1>Create Your Custom <span className='highlight'>Interview Plan</span></h1>
                <p>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
            </header>

            {/* Error Message */}
            {error && (
                <div style={{
                    maxWidth: '900px',
                    width: '100%',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'rgba(255, 77, 77, 0.15)',
                    border: '1px solid #ff4d4d',
                    borderRadius: '0.5rem',
                    color: '#ff6b6b',
                    fontSize: '0.875rem',
                    textAlign: 'center'
                }}>
                    {error}
                </div>
            )}

            {/* Main Card */}
            <div className='interview-card'>
                <div className='interview-card__body'>

                    {/* Left Panel - Job Description */}
                    <div className='panel panel--left'>
                        <div className='panel__header'>
                            <span className='panel__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                            </span>
                            <h2>Target Job Description</h2>
                            <span className='badge badge--required'>Required</span>
                        </div>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => { setJobDescription(e.target.value) }}
                            className='panel__textarea'
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={5000}
                        />
                        <div className='char-counter'>{jobDescription.length} / 5000 chars</div>
                    </div>

                    {/* Vertical Divider */}
                    <div className='panel-divider' />

                    {/* Right Panel - Profile */}
                    <div className='panel panel--right'>
                        <div className='panel__header'>
                            <span className='panel__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </span>
                            <h2>Your Profile</h2>
                        </div>

                        {/* Upload Resume */}
                        <div className='upload-section'>
                            <label className='section-label'>
                                Upload Resume
                                <span className='badge badge--best'>Best Results</span>
                            </label>
                            <label className='dropzone' htmlFor='resume'>
                                <span className='dropzone__icon'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                </span>
                                <p className='dropzone__title'>
                                    {selectedFile ? `Selected: ${selectedFile.name}` : 'Click to upload or drag & drop'}
                                </p>
                                <p className='dropzone__subtitle'>
                                    {selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB` : 'PDF or DOCX (Max 5MB)'}
                                </p>
                                <input
                                    ref={resumeInputRef}
                                    onChange={handleFileChange}
                                    hidden
                                    type='file'
                                    id='resume'
                                    name='resume'
                                    accept='.pdf,.docx'
                                />
                            </label>
                        </div>

                        {/* OR Divider */}
                        <div className='or-divider'><span>OR</span></div>

                        {/* Quick Self-Description */}
                        <div className='self-description'>
                            <label className='section-label' htmlFor='selfDescription'>Quick Self-Description</label>
                            <textarea
                                value={selfDescription}
                                onChange={(e) => { setSelfDescription(e.target.value) }}
                                id='selfDescription'
                                name='selfDescription'
                                className='panel__textarea panel__textarea--short'
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        {/* Info Box */}
                        <div className='info-box'>
                            <span className='info-box__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" stroke="#1a1f27" strokeWidth="2" /><line x1="12" y1="16" x2="12.01" y2="16" stroke="#1a1f27" strokeWidth="2" /></svg>
                            </span>
                            <p>Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.</p>
                        </div>
                    </div>
                </div>

                {/* Card Footer */}
                <div className='interview-card__footer'>
                    <span className='footer-info'>AI-Powered Strategy Generation &bull; Approx 30s</span>
                    <button
                        onClick={handleGenerateReport}
                        className='generate-btn'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                        Generate My Interview Strategy
                    </button>
                </div>
            </div>

            {/* Recent Reports List */}
            {reports && reports.length > 0 && (
                <section className='recent-reports'>
                    <h2>My Recent Interview Plans</h2>
                    <ul className='reports-list'>
                        {reports.map(rep => (
                            <li key={rep._id} className='report-item' onClick={() => navigate(`/interview/${rep._id}`)}>
                                <div className='report-item__header'>
                                    <h3>{rep.title || 'Untitled Position'}</h3>
                                    {confirmDeleteId === rep._id ? (
                                        <div className='report-item__confirm' onClick={(e) => e.stopPropagation()}>
                                            <button
                                                type='button'
                                                className='report-delete-confirm'
                                                disabled={deletingId === rep._id}
                                                onClick={(e) => handleDeleteReport(e, rep._id)}
                                            >
                                                {deletingId === rep._id ? '...' : 'Delete'}
                                            </button>
                                            <button
                                                type='button'
                                                className='report-delete-cancel'
                                                disabled={deletingId === rep._id}
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setConfirmDeleteId(null)
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            type='button'
                                            className='report-delete-btn'
                                            title='Delete interview strategy'
                                            aria-label='Delete interview strategy'
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                setConfirmDeleteId(rep._id)
                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="3 6 5 6 21 6" />
                                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                                <path d="M10 11v6" />
                                                <path d="M14 11v6" />
                                                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                                <p className='report-meta'>Generated on {new Date(rep.createdAt).toLocaleDateString()}</p>
                                <p className={`match-score ${rep.matchScore >= 80 ? 'score--high' : rep.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>Match Score: {rep.matchScore}%</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Page Footer */}
            <footer className='page-footer'>
                <a href='#'>Privacy Policy</a>
                <a href='#'>Terms of Service</a>
                <a href='#'>Help Center</a>
            </footer>
        </div>
    )
}

export default Home

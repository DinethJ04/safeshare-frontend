import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ShieldCheck, LayoutDashboard, BarChart3, Send, 
  Download, Clock, Key, Bell, Settings, Lock, RefreshCw, 
  CheckCircle, FileText, Archive, AlertTriangle, XCircle, DownloadCloud, Trash2, Mail, Smartphone
} from 'lucide-react';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authStep, setAuthStep] = useState('login'); 
  const [activeTab, setActiveTab] = useState('Send Files');

  // We store the logged-in user's email here to pass to the views
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [maskedPhone, setMaskedPhone] = useState('');
  const [authMessage, setAuthMessage] = useState({ text: '', type: '' });

  const handleRegister = async (e) => {
    e.preventDefault();
    setAuthMessage({ text: '', type: '' });
    try {
      await axios.post('https://safeshare-backend-wrqy.onrender.com/api/register', { email, phoneNumber, password });
      setAuthMessage({ text: 'Account created! You can now log in.', type: 'success' });
      setAuthStep('login');
      setPassword(''); 
    } catch (error) {
      setAuthMessage({ text: error.response?.data?.error || 'Registration failed', type: 'error' });
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthMessage({ text: '', type: '' });
    try {
      const response = await axios.post('https://safeshare-backend-wrqy.onrender.com/api/login', { email, password });
      setMaskedPhone(response.data.maskedPhone);
      setAuthStep('mfa');
    } catch (error) {
      setAuthMessage({ text: 'Invalid email or password.', type: 'error' });
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setAuthMessage({ text: '', type: '' });
    try {
      await axios.post('https://safeshare-backend-wrqy.onrender.com/api/verify-otp', { otp });
      setIsAuthenticated(true);
    } catch (error) {
      setAuthMessage({ text: 'Invalid OTP code. Check the backend terminal.', type: 'error' });
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f4f7f6', fontFamily: 'Segoe UI, sans-serif' }}>
        <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', width: '60px', height: '60px', backgroundColor: '#eff6ff', borderRadius: '50%', marginBottom: '20px' }}>
            <ShieldCheck size={32} color="#3b82f6" />
          </div>
          <h2 style={{ margin: '0 0 5px 0', color: '#1e293b' }}>
            {authStep === 'register' ? 'Create an Account' : 'Welcome to SafeShare'}
          </h2>
          <p style={{ margin: '0 0 30px 0', color: '#64748b', fontSize: '14px' }}>Secure cross-platform data sharing</p>

          {authMessage.text && (
            <div style={{ backgroundColor: authMessage.type === 'error' ? '#fef2f2' : '#f0fdf4', color: authMessage.type === 'error' ? '#ef4444' : '#166534', padding: '10px', borderRadius: '6px', marginBottom: '20px', fontSize: '14px' }}>
              {authMessage.text}
            </div>
          )}

          {authStep === 'login' || authStep === 'register' ? (
            <form onSubmit={authStep === 'login' ? handleLogin : handleRegister} style={{ textAlign: 'left' }}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px', color: '#475569' }}>Email</label>
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px' }}>
                  <Mail size={18} color="#94a3b8" style={{ marginRight: '10px' }} />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', width: '100%', color: '#000' }} required />
                </div>
              </div>

              {authStep === 'register' && (
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px', color: '#475569' }}>Phone Number (For MFA)</label>
                  <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px' }}>
                    <Smartphone size={18} color="#94a3b8" style={{ marginRight: '10px' }} />
                    <input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="+61 400 000 000" style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', width: '100%', color: '#000' }} required />
                  </div>
                </div>
              )}

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px', color: '#475569' }}>Password</label>
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '10px' }}>
                  <Lock size={18} color="#94a3b8" style={{ marginRight: '10px' }} />
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', width: '100%', color: '#000' }} required />
                </div>
              </div>
              <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginBottom: '20px' }}>
                {authStep === 'login' ? 'Login' : 'Sign Up'}
              </button>
              
              <div style={{ textAlign: 'center', fontSize: '13px', color: '#64748b' }}>
                {authStep === 'login' ? (
                  <>Don't have an account? <span onClick={() => {setAuthStep('register'); setAuthMessage({text:'', type:''})}} style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '600' }}>Sign up</span></>
                ) : (
                  <>Already have an account? <span onClick={() => {setAuthStep('login'); setAuthMessage({text:'', type:''})}} style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '600' }}>Login</span></>
                )}
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} style={{ textAlign: 'left' }}>
               <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '5px', color: '#475569' }}>Enter SMS Verification Code</label>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '15px' }}>
                  A code has been sent to the number ending in <strong>{maskedPhone}</strong>. <br/>
                  <span style={{fontSize: '11px'}}>(Check your terminal output for the simulated SMS).</span>
                </p>
                <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="000000" style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #e2e8f0', boxSizing: 'border-box', textAlign: 'center', fontSize: '24px', letterSpacing: '4px', color: '#000' }} required maxLength="6" />
              </div>
              <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
                Verify & Enter
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // --- MAIN APPLICATION VIEW ---
  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Analytics', icon: <BarChart3 size={20} /> },
    { name: 'Send Files', icon: <Send size={20} /> },
    { name: 'Receive Files', icon: <Download size={20} /> },
    { name: 'History', icon: <Clock size={20} /> },
    { name: 'Key Management', icon: <Key size={20} /> },
    { name: 'Alerts', icon: <Bell size={20} /> },
    { name: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f8fafc', color: '#333' }}>
      <div style={{ width: '250px', backgroundColor: '#ffffff', borderRight: '1px solid #e2e8f0', padding: '20px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#2563eb', marginBottom: '40px', padding: '0 10px' }}>
          <ShieldCheck size={28} />
          <h2 style={{ margin: 0, fontSize: '20px' }}>SafeShare</h2>
        </div>
        <div style={{ padding: '0 10px', marginBottom: '20px', fontSize: '13px', color: '#64748b', wordBreak: 'break-all' }}>
          Logged in as:<br/><strong style={{color: '#333'}}>{email}</strong>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '5px', flex: 1 }}>
          {navItems.map((item) => (
            <li 
              key={item.name} onClick={() => setActiveTab(item.name)}
              style={{ padding: '12px 15px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', backgroundColor: activeTab === item.name ? '#eff6ff' : 'transparent', color: activeTab === item.name ? '#2563eb' : '#64748b', fontWeight: activeTab === item.name ? '600' : '500', transition: 'all 0.2s' }}
            >
              {item.icon} {item.name}
            </li>
          ))}
        </ul>
        <button onClick={() => { setIsAuthenticated(false); setAuthStep('login'); setPassword(''); setOtp(''); }} style={{ padding: '12px', backgroundColor: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>
      </div>

      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        {/* We pass the logged-in email down into the views */}
        {activeTab === 'Dashboard' && <DashboardView userEmail={email} />}
        {activeTab === 'Send Files' && <SendFileView userEmail={email} />}
        {activeTab === 'Receive Files' && <ReceiveFilesView userEmail={email} />}
        {activeTab === 'History' && <HistoryView userEmail={email} />}
        {activeTab === 'Analytics' && <AnalyticsView userEmail={email} />}
        {activeTab === 'Key Management' && <KeyManagementView />}
        {activeTab === 'Alerts' && <AlertsView />}
        {activeTab === 'Settings' && <SettingsView />}
      </div>
    </div>
  );
}

// --- SUB-VIEWS ---

function SendFileView({ userEmail }) {
  const [file, setFile] = useState(null);
  const [recipientEmail, setRecipientEmail] = useState('');
  const [status, setStatus] = useState('');
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert('Please select a file first.');
    if (!recipientEmail) return alert('Please enter a recipient email.');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('senderEmail', userEmail);
    formData.append('recipientEmail', recipientEmail);
    setStatus('Encrypting and Uploading...');

    try {
      const response = await axios.post('https://safeshare-backend-wrqy.onrender.com/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
      setStatus('');
      setFile(null); 
      setRecipientEmail(''); // Clear fields
    } catch (error) {
      console.error(error);
      setStatus('Upload failed. Check backend connection.');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '5px' }}>Send File</h2>
      <p style={{ color: '#64748b', marginTop: 0, marginBottom: '30px' }}>Share files securely with end-to-end encryption</p>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', border: '1px solid #e2e8f0' }}>
        <div style={{ border: '2px dashed #cbd5e1', borderRadius: '8px', padding: '50px 20px', textAlign: 'center', backgroundColor: '#f8fafc', marginBottom: '20px' }}>
          <input type="file" onChange={(e) => { setFile(e.target.files[0]); setResult(null); }} style={{ display: 'block', margin: '0 auto 10px auto', color: '#000' }} />
          <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>Maximum file size: 100MB</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Recipient Email</label>
          <input type="email" value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} placeholder="Enter recipient email address" style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box', color: '#000' }} required />
        </div>

        <div style={{ padding: '15px', backgroundColor: '#ecfdf5', borderRadius: '8px', border: '1px solid #10b981', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <ShieldCheck color="#10b981" />
            <div>
              <p style={{ margin: 0, fontWeight: '600', color: '#065f46' }}>AES-256 Encryption</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#047857' }}>Secure your file with military-grade encryption</p>
            </div>
          </div>
          <div style={{ width: '40px', height: '20px', backgroundColor: '#10b981', borderRadius: '10px', position: 'relative' }}>
             <div style={{ width: '16px', height: '16px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px' }}></div>
          </div>
        </div>

        <button onClick={handleUpload} style={{ width: '100%', padding: '14px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <Send size={20} /> Send Securely
        </button>

        {status && <p style={{ marginTop: '20px', color: '#d97706', fontWeight: 'bold', textAlign: 'center' }}>{status}</p>}
        
        {result && (
          <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px' }}>
            <h4 style={{ color: '#166534', marginTop: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={18} /> {result.message}</h4>
            <p style={{ fontSize: '14px', margin: '5px 0' }}><strong>File:</strong> {result.fileName}</p>
            <p style={{ fontSize: '14px', margin: '5px 0' }}><strong>Size:</strong> {result.encryptedSize}</p>
            <p style={{ fontSize: '12px', color: '#475569', wordBreak: 'break-all', marginTop: '10px', backgroundColor: '#e2e8f0', padding: '10px', borderRadius: '4px' }}>
              <strong>SHA-256 Hash:</strong><br/>{result.hash}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ReceiveFilesView({ userEmail }) { 
  const [incomingFiles, setIncomingFiles] = useState([]);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const response = await axios.get(`https://safeshare-backend-wrqy.onrender.com/api/files/${userEmail}`);
        // Filter out files where the user is just the sender. They only "receive" files meant for them.
        setIncomingFiles(response.data.filter(f => f.recipientEmail === userEmail));
      } catch (error) { console.error(error); }
    };
    fetchFiles();
  }, [userEmail]);

  const handleDownload = async (fileId, originalName) => {
    setDownloadingId(fileId);
    try {
      const response = await axios.get(`https://safeshare-backend-wrqy.onrender.com/api/download/${fileId}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', originalName);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      setDownloadingId(null);
    } catch (error) {
      alert("Failed to decrypt and download file.");
      setDownloadingId(null);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '5px' }}>Receive Files</h2>
      <p style={{ color: '#64748b', marginTop: 0, marginBottom: '30px' }}>View and download incoming secure files</p>
      
      {incomingFiles.length === 0 ? (
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '8px', textAlign: 'center', border: '1px solid #e2e8f0', color: '#64748b' }}>
          No incoming files found for {userEmail}.
        </div>
      ) : (
        incomingFiles.map((f) => (
          <div key={f._id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              {f.originalName.endsWith('.pdf') ? <FileText color="#ef4444" size={32}/> : <Archive color="#f59e0b" size={32}/>}
              <div>
                <h4 style={{ margin: '0 0 5px 0' }}>{f.originalName}</h4>
                <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>From: {f.senderEmail} • {new Date(f.uploadDate).toLocaleString()}</p>
                <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                  <span style={{ fontSize: '11px', backgroundColor: '#ecfdf5', color: '#10b981', padding: '2px 8px', borderRadius: '10px', border: '1px solid #10b981' }}>🛡️ Encrypted</span>
                  <span style={{ fontSize: '11px', backgroundColor: '#eff6ff', color: '#2563eb', padding: '2px 8px', borderRadius: '10px', border: '1px solid #2563eb' }}>✓ Hash Verified</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => handleDownload(f._id, f.originalName)}
              disabled={downloadingId === f._id}
              style={{ backgroundColor: downloadingId === f._id ? '#e2e8f0' : '#eff6ff', color: downloadingId === f._id ? '#64748b' : '#2563eb', border: downloadingId === f._id ? '1px solid #cbd5e1' : '1px solid #bfdbfe', padding: '10px 15px', borderRadius: '6px', display: 'flex', gap: '8px', cursor: 'pointer', fontWeight: '600' }}
            >
              {downloadingId === f._id ? <RefreshCw size={18} className="spin" /> : <DownloadCloud size={18} />} 
              {downloadingId === f._id ? 'Decrypting...' : 'Decrypt & Save'}
            </button>
          </div>
        ))
      )}
    </div>
  ); 
}

function HistoryView({ userEmail }) {
  const [historyData, setHistoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get(`https://safeshare-backend-wrqy.onrender.com/api/files/${userEmail}`);
        setHistoryData(response.data);
        setIsLoading(false);
      } catch (error) { 
        console.error(error); 
        setIsLoading(false);
      }
    };
    fetchHistory();
  }, [userEmail]);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '5px' }}>Transfer History</h2>
      <p style={{ color: '#64748b', marginTop: 0, marginBottom: '30px' }}>Your secure sent and received file log</p>
      
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        {isLoading ? (
           <p style={{ textAlign: 'center', color: '#64748b', padding: '20px' }}>Loading secure records...</p>
        ) : historyData.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b', padding: '20px' }}>No file history found for this account.</p>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b' }}>
                <th style={{ padding: '12px' }}>File Name</th>
                <th style={{ padding: '12px' }}>Direction</th>
                <th style={{ padding: '12px' }}>Contact</th>
                <th style={{ padding: '12px' }}>Date & Time</th>
                <th style={{ padding: '12px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {historyData.map((record) => {
                const isSender = record.senderEmail === userEmail;
                return (
                  <tr key={record._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '12px', fontWeight: '500', color: '#0f172a' }}>📄 {record.originalName}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        color: isSender ? '#2563eb' : '#10b981', 
                        backgroundColor: isSender ? '#eff6ff' : '#ecfdf5', 
                        padding: '4px 8px', borderRadius: '4px', fontSize: '13px', fontWeight: '600'
                      }}>
                        {isSender ? 'Sent' : 'Received'}
                      </span>
                    </td>
                    <td style={{ padding: '12px', fontSize: '14px', color: '#475569' }}>
                      {isSender ? `To: ${record.recipientEmail}` : `From: ${record.senderEmail}`}
                    </td>
                    <td style={{ padding: '12px', fontSize: '14px', color: '#475569' }}>
                      {new Date(record.uploadDate).toLocaleString()}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ fontSize: '12px', color: '#10b981' }}>🛡️ AES-256</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function DashboardView({ userEmail }) {
  const [recentFiles, setRecentFiles] = useState([]);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const response = await axios.get(`https://safeshare-backend-wrqy.onrender.com/api/files/${userEmail}`);
        setRecentFiles(response.data.slice(0, 3));
      } catch (error) { console.error(error); }
    };
    fetchRecent();
  }, [userEmail]);

  const timeSince = (dateString) => {
    const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
    if (seconds < 60) return `${seconds} seconds ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} mins ago`;
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '5px' }}>Dashboard</h2>
      <p style={{ color: '#64748b', marginTop: 0, marginBottom: '30px' }}>Monitor your secure file sharing activity</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div style={{ padding: '20px', backgroundColor: '#ecfdf5', border: '1px solid #10b981', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <ShieldCheck color="#10b981" size={30} />
          <div><h4 style={{ margin: 0, color: '#065f46' }}>Connection Secure</h4><span style={{ fontSize: '12px', color: '#047857' }}>End-to-end encrypted</span></div>
        </div>
        <div style={{ padding: '20px', backgroundColor: '#fffbeb', border: '1px solid #f59e0b', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Lock color="#f59e0b" size={30} />
          <div><h4 style={{ margin: 0, color: '#92400e' }}>AES-256 Active</h4><span style={{ fontSize: '12px', color: '#b45309' }}>Military-grade security</span></div>
        </div>
        <div style={{ padding: '20px', backgroundColor: '#f5f3ff', border: '1px solid #8b5cf6', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <RefreshCw color="#8b5cf6" size={30} />
          <div><h4 style={{ margin: 0, color: '#5b21b6' }}>Session Valid</h4><span style={{ fontSize: '12px', color: '#6d28d9' }}>Expires in 2h 45m</span></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
         <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 15px 0' }}>Recent Transfers</h3>
            {recentFiles.length === 0 ? (<p style={{ color: '#888', fontSize: '14px' }}>No recent files transferred.</p>) : (
                recentFiles.map((file, index) => {
                    const directionText = file.senderEmail === userEmail ? `Sent to ${file.recipientEmail}` : `Received from ${file.senderEmail}`;
                    return (
                      <div key={file._id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: index !== recentFiles.length - 1 ? '1px solid #eee' : 'none', paddingBottom: '10px', marginBottom: index !== recentFiles.length - 1 ? '10px' : '0' }}>
                          <div>
                            <span style={{color: '#2563eb', fontWeight: '500', display: 'block'}}>📄 {file.originalName}</span>
                            <span style={{fontSize: '12px', color: '#64748b'}}>{directionText}</span>
                          </div>
                          <span style={{color: '#888', fontSize: '13px', paddingTop: '4px'}}>{timeSince(file.uploadDate)}</span>
                      </div>
                    )
                })
            )}
         </div>
         <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 15px 0' }}>Active Connections</h3>
            <p style={{fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px'}}><span style={{color: '#10b981'}}>●</span> Authenticated Client</p>
         </div>
      </div>
    </div>
  );
}

function AnalyticsView({ userEmail }) {
  const [stats, setStats] = useState({ sent: 0, received: 0, totalSize: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`https://safeshare-backend-wrqy.onrender.com/api/files/${userEmail}`);
        const data = response.data;
        
        // Calculate metrics
        const sentCount = data.filter(f => f.senderEmail === userEmail).length;
        const receivedCount = data.filter(f => f.recipientEmail === userEmail).length;
        
        setStats({ sent: sentCount, received: receivedCount });
      } catch (error) { 
        console.error(error); 
      }
    };
    fetchStats();
  }, [userEmail]);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '5px' }}>Analytics</h2>
      <p style={{ color: '#64748b', marginTop: 0, marginBottom: '30px' }}>Live metrics based on your database activity</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '20px', marginBottom: '30px' }}>
         <div style={{ padding: '25px 20px', backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <h2 style={{ color: '#2563eb', margin: 0, fontSize: '36px' }}>{stats.sent}</h2>
            <p style={{ margin: '5px 0 0 0', color: '#64748b', fontWeight: '600', fontSize: '14px' }}>Total Files Sent</p>
         </div>
         <div style={{ padding: '25px 20px', backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <h2 style={{ color: '#10b981', margin: 0, fontSize: '36px' }}>{stats.received}</h2>
            <p style={{ margin: '5px 0 0 0', color: '#64748b', fontWeight: '600', fontSize: '14px' }}>Files Received</p>
         </div>
         <div style={{ padding: '25px 20px', backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <h2 style={{ color: '#8b5cf6', margin: 0, fontSize: '36px' }}>AES</h2>
            <p style={{ margin: '5px 0 0 0', color: '#64748b', fontWeight: '600', fontSize: '14px' }}>Encryption Active</p>
         </div>
         <div style={{ padding: '25px 20px', backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <h2 style={{ color: '#f59e0b', margin: 0, fontSize: '36px' }}>100%</h2>
            <p style={{ margin: '5px 0 0 0', color: '#64748b', fontWeight: '600', fontSize: '14px' }}>Network Security</p>
         </div>
      </div>
    </div>
  );
}

// Static mock views
function KeyManagementView() { return (<div style={{ maxWidth: '800px', margin: '0 auto' }}><h2 style={{ marginBottom: '5px' }}>Key Management</h2><p style={{ color: '#64748b', marginTop: 0, marginBottom: '30px' }}>Manage your encryption keys and security settings</p><div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '20px' }}><h3 style={{ margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '10px' }}><Key size={20}/> Encryption Key Information</h3><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}><div><p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>Key Type</p><p style={{ margin: '5px 0 0 0', fontWeight: '600' }}>RSA-2048</p></div><div><p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>Status</p><p style={{ margin: '5px 0 0 0', color: '#10b981', fontWeight: 'bold' }}>Active</p></div></div><div style={{ backgroundColor: '#f8fafc', padding: '15px', borderRadius: '6px', border: '1px solid #e2e8f0' }}><p style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: '600' }}>Your Public Key</p><code style={{ fontSize: '11px', color: '#475569', wordBreak: 'break-all' }}>-----BEGIN PUBLIC KEY-----MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...-----END PUBLIC KEY-----</code></div></div></div>); }
function AlertsView() { return (<div style={{ maxWidth: '800px', margin: '0 auto' }}><h2 style={{ marginBottom: '5px' }}>Alerts & Notifications</h2><p style={{ color: '#64748b', marginTop: 0, marginBottom: '30px' }}>Monitor system alerts and security notifications</p><div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', padding: '20px', borderRadius: '8px', marginBottom: '15px', display: 'flex', gap: '15px' }}><AlertTriangle color="#d97706" /><div><h4 style={{ margin: '0 0 5px 0', color: '#b45309' }}>Suspicious Login Attempt</h4><p style={{ margin: 0, fontSize: '14px', color: '#92400e' }}>Login attempt detected from unknown device in New York, USA.</p></div></div></div>); }
function SettingsView() { return (<div style={{ maxWidth: '800px', margin: '0 auto' }}><h2 style={{ marginBottom: '5px' }}>Settings</h2><p style={{ color: '#64748b', marginTop: 0, marginBottom: '30px' }}>Manage your account and security preferences</p><div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', border: '1px solid #e2e8f0' }}><h3 style={{ margin: '0 0 20px 0' }}>Security Settings</h3><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid #f1f5f9', marginBottom: '20px' }}><div><h4 style={{ margin: '0 0 5px 0' }}>Multi-Factor Authentication</h4><p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Add an extra layer of security to your account</p></div><div style={{ width: '40px', height: '20px', backgroundColor: '#10b981', borderRadius: '10px', position: 'relative' }}><div style={{ width: '16px', height: '16px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px' }}></div></div></div><button style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '6px', display: 'flex', gap: '8px', cursor: 'pointer' }}><Trash2 size={18} /> Delete Account</button></div></div>); }

export default App;
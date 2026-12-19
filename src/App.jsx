import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import IssuesPage from './pages/IssuesPage'
import IssueFormPage from './pages/IssueFormPage'
import IssueDetailPage from './pages/IssueDetailPage'
import { ActivityPage, AutomationsPage, OverviewPage, ProfilePage,WorkspacePage } from './pages/WorkspacePages'

export default function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<OverviewPage/>}/>
    <Route path="issues" element={<IssuesPage/>}/>
    <Route path="activity" element={<ActivityPage/>}/>
    <Route path="automations" element={<AutomationsPage/>}/>
    <Route path="profile" element={<ProfilePage/>}/>
    <Route path="workspace" element={<WorkspacePage/>}/>
    <Route path="issues/new" element={<IssueFormPage/>}/>
    <Route path="issues/:id" element={<IssueDetailPage/>}/>
    <Route path="issues/:id/edit" element={<IssueFormPage/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Route></Routes>
}

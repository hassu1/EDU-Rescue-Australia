import { Route, Routes } from "react-router-dom";
import "./App.css";
import {
  About,
  AddCategory,
  AddPost,
  AddUser,
  AdminLayout,
  AdminLeads,
  AdminLogin,
  AllPost,
  AssignmentHelp,
  Blogs,
  ClassHelp,
  ClientLayout,
  Contact,
  Dashboard,
  DeleteUser,
  EditCategory,
  EditPost,
  EditUser,
  EssayHelp,
  ExamHelp,
  Home,
  Homework,
  PayByStripe,
  ResearchProposal,
  SinglePost,
  Thankyou,
  ThesisHelp,
  TotalCategory,
  TotalUser,

} from "./index";
import { useEffect } from "react";
import NotFound from "./client/pages/NotFound";
import ScrollToTop from "./client/components/ScrollToTop";

function App() {

  useEffect(() => {
    window.scrollTo(0, 0); // Or document.getElementById('root').scrollTo(0, 0);
  }, []);

  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/admin/*" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />

        {/* Admin User */}
        {/* <Route path="add-user" element={<AddUser />} />
        <Route path="leads" element={<AdminLeads />} />
        <Route path="all-user" element={<TotalUser />} />
        <Route path="edit-user/:id" element={<EditUser />} />
        <Route path="delete-user/:id" element={<DeleteUser />} /> */}

        {/* Posts  */}
        {/* <Route path="post" element={<AllPost />} />
        <Route path="add-post" element={<AddPost />} />
        <Route path="edit-post/:id" element={<EditPost />} />
        <Route path="add-category" element={<AddCategory />} />
        <Route path="categories" element={<TotalCategory />} />
        <Route path="edit-category/:id" element={<EditCategory />} /> */}


        <Route path="login"  element={<AdminLogin />} />
        {/* Add more admin routes here */}
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/">
        <Route element={<ClientLayout />}>
          <Route index element={<Home />} />
          <Route path="about-us" element={<About />} />
          <Route path="online-assignment-help" element={<AssignmentHelp />} />
          <Route path="online-class-help" element={<ClassHelp />} />
          <Route path="online-exam-help" element={<ExamHelp />} />
          <Route path="online-essay-help" element={<EssayHelp />} />
          <Route path="homework" element={<Homework />} />
          <Route path="research-proposal" element={<ResearchProposal />} />
          <Route path="thesis-help" element={<ThesisHelp />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="privacy-policy" element={<PayByStripe />} />
          <Route path="thankyou" element={<Thankyou />} />
          <Route path="terms" element={<Blogs />} />      

          {/* Do not nest NotFound within ClientLayout */}
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </>
  );
}

export default App;

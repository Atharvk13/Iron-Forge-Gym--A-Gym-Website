/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Classes } from './pages/Classes';
import { Trainers } from './pages/Trainers';
import { Memberships } from './pages/Memberships';
import { Book } from './pages/Book';
import { Diet } from './pages/Diet';
import { Facilities } from './pages/Facilities';
import { Feedback } from './pages/Feedback';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Article } from './pages/Article';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/memberships" element={<Memberships />} />
          <Route path="/book" element={<Book />} />
          <Route path="/diet" element={<Diet />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<Article />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}


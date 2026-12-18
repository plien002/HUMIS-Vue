import { createRouter, createWebHistory } from 'vue-router'
import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from "@/views/ContactUs.vue";
import FacultyDetails from "@/views/faculty-and-staff/FacultyDetails.vue";
import StaffListing from "@/views/faculty-and-staff/StaffListing.vue";
import FacultyListing from "@/views/faculty-and-staff/FacultyListing.vue";
import NewFaculty from "@/views/faculty-and-staff/NewFaculty.vue";
import FacultyAndStaffLandingPage from "@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue";
import UndergraduateStudents from "@/views/undergraduate/UndergraduateStudents.vue";
import UndergraduateAdvising from "@/views/undergraduate/UndergraduateAdvising.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHomepage,
      meta: {
        hideMe: true,
        prettyName: 'Home',
      }
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUs,
      meta: {
        hideMe: false,
        prettyName: 'About',
      }
    },
    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
      meta: {
        hideMe: false,
        prettyName: 'Contact Us',
      }
    },
    {
      path: '/faculty-and-staff',
      name: 'faculty-and-staff',
      component: FacultyAndStaffLandingPage,
      redirect: {name: 'new-faculty'},
      /* These are this pages's (route's) child routes (or pages) */
      children: [
        {
          path: 'new-faculty',
          name: 'new-faculty',
          component: NewFaculty,
        },
        {
          path: 'faculty-listing',
          name: 'faculty-listing',
          component: FacultyListing,
        },
        {
          path: 'staff-listing',
          name: 'staff-listing',
          component: StaffListing,
        },
        {
          path: 'faculty-details/:facultyId',
          name: 'faculty-details',
          component: FacultyDetails,
        }
      ],
      meta: {
        prettyName: 'Faculty and Staff',
        hideMe: false,
      }
    },
    {
      path: '/undergraduate',
      name: 'undergraduate',
      component: UndergraduateStudents,
      redirect: {name: 'undergraduate-students'},
      children: [
        {
          path: 'undergraduate-students',
          name: 'undergraduate-students',
          component: UndergraduateStudents,
        },
        {
          path: 'undergraduate-advising',
          name: 'undergraduate-advising',
          component: UndergraduateAdvising,
        }
      ],
      meta: {
        prettyName: 'Undergraduate Students',
        hideMe: false,
      }
    },
  ],
})

export default router

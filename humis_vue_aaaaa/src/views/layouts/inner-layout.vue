<script setup>

</script>

<template>
  <section class="container">
    <header>

      <a href="index.html">
        <img src="@/assets/images/historyHeader.gif" alt="header">
      </a>
      <img src="@/assets/images/histBooks01.jpg" alt="books">
    </header>

    <section class="middle">
      <div class="left-side">
        <nav class="left-nav">
          <a href="about-us.html">About Us</a>
          <a href="#">Faculty &amp; Staff</a>
          <a href="#">Undergraduate Students</a>
          <a href="#">Graduate Students</a>
          <a href="#">Courses &amp; Syllabi</a>
          <a href="#">News &amp; Announcements</a>
          <a href="friends-alumni.html">Friends &amp; Alumni</a>
          <a href="#">Contact Us</a>
        </nav>

        <div class="login-links">
          <img src="@/assets/images/login-cis.gif" alt="Login to CIS">
          <img src="@/assets/images/login-humis.gif" alt="Login to HUMIS">
        </div>
      </div>

      <section class="inner">
        <nav class="drop-down-menu">
          Navigation:
          <label for="DropDown">
            <select name="DropDown" id="DropDown">
              <option value="about-us.html">About Us</option>
              <option value="">Faculty &amp; Staff</option>
              <option value="">Undergraduate Students</option>
              <option value="">Graduate Students</option>
              <option value="">Courses &amp; Syllabi</option>
              <option value="">News &amp; Announcements</option>
              <option value="">Friends &amp; Alumni</option>
              <option value="">Contact Us</option>
            </select>
          </label>
        </nav>

        <nav class="minor top">
          <a href="#">Campus Directory</a>
          <a href="#">Department Calendar</a>
          <a href="#">Contact Us</a>

          <a href="#">
            <img src="@/assets/images/u_small.gif" alt="U of U logo">
          </a>
        </nav>

        <main>
          <slot></slot>
        </main>

        <nav class="minor bottom">
          <a href="#">Disclaimer</a>
          <a href="#">Text Only</a>
          <a href="#">Webmaster</a>
        </nav>
      </section>
    </section>

    <footer>
      380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>

  </section>

</template>

<style scoped>
  section.container {
    background-color: white;
    display: flex;
    flex-direction: column;
    min-height: 70vh;
    justify-content: space-between;
    max-width: 780px;

    header {
      img {
        width: 100%;
        display: block;
      }
    }

    section.middle {
      height: 100%;
      display: flex;
      flex-direction: column;

      div.left-side {
        display: none;
      }

      section.inner {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;

        nav.drop-down-menu {
          display: flex;
          gap: 20px;
          justify-content: center;
          background-color: var(--green-light);
          padding: 20px 10px;
          order: -1;

          label {
            select {
              width: 100%;
            }
          }
        }

        nav.contact {
          display: flex;
          justify-content: left;
          align-items: center;
          font-size: 10px;

          a {

            color: red;
            text-transform: uppercase;
            text-decoration: none;
            border-right: 1px solid red;
            padding-right: 5px;
            padding-left: 5px;

            /*border-bottom: 2px solid var(--histdeptgreen); */

            &:hover {
              text-decoration: underline;
              color: black;
            }
          }
        }

        nav.minor {
          display: flex;
          justify-content: center;
          font-size: 10px;
          align-items: center;

          a {
            color: var(--black);
            border-right: 2px solid black;
            padding-right: 5px;
            margin-right: 5px;
            text-decoration: none;

            &:hover {
              text-decoration: underline;
            }

            img {
              vertical-align: middle;
            }

            &:last-of-type {
              border-right: none;
            }
          }

          &.top {
            text-transform: uppercase;
            font-weight: bold;
            font-size: 12px;
            margin: 5px;
            order: -2;
            justify-content: center;
          }

          &.bottom {
            font-weight: bold;
            font-size: 12px;
            margin: 5px;
            justify-content: Right;
          }
        }

        main {
          padding: 30px;
        }
      }
    }

    footer {
      color: white;
      background-color: var(--histdeptgreen);
      text-align: center;
      padding: 10px;
      font-size: 10px;
    }


    /* Tablet and up overrides */
    @media screen and (width >= 600px) {
      section.middle {
        flex-direction: row;

        div.left-side {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: 30%;
          background-color: var(--gray-light);
          border-right: 2px solid var(--green-light);
          padding: 10px;

          nav.left-nav {
            margin: 20px 20px 0;

            a {
              display: block;
              text-transform: uppercase;
              font-size: 12px;
              font-weight: bold;
              color: var(--black);
              border-bottom: 2px solid var(--histdeptgreen);
              text-decoration: none;
              padding: 10px 0 10px 10px;

              &:hover {
                background-color: var(--histdeptgreen);
                color: #fff;
              }
            }
          }

          div.login-links {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 100%;
            gap: 10px;
          }
        }

        section.inner {
          width: 70%;

          nav.drop-down-menu {
            display: none;
          }

          nav.minor {
            justify-content: flex-end;
            padding: 5px;
          }
        }
      }
    }
  }

</style>
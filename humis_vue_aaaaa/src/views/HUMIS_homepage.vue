<script setup>

</script>

<template>
  <div class="container">

    <header>
      <img src="@/assets/images/historyHome.gif" alt="U of U History Department">
      <img src="@/assets/images/histHomepic.jpg" alt="Shelf of Books">
    </header>

    <section class="middle">
      <nav>
        <a href="#">Campus Directory</a>
        <a href="#">Department Calendar</a>
        <a href="#">Contact Us</a>

        <a href="#">
          <img src="@/assets/images/u_small.gif" alt="U of U logo">
        </a>
      </nav>

      <nav class="drop-down-menu">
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

      <div class="green-box">
        <aside class="left-side">
          <nav class="left-nav">
            <a href="about-us.html">About Us</a>
            <a href="#">Faculty &amp; Staff</a>
            <a href="#">Undergraduate Students</a>
            <a href="#">Graduate Students</a>
            <a href="#">Courses &amp; Syllabi</a>
            <a href="#">News &amp; Announcements</a>
            <a href="#">Friends &amp; Alumni</a>
            <a href="#">Contact Us</a>
          </nav>
        </aside>

        <main>
          <img src="@/assets/images/women_w_pottery.jpg" alt="Women With Pottery">

        </main>
      </div>



      <nav class="bottom">
        <a href="#">Disclaimer</a>
        <a href="#">Text Only</a>
        <a href="#">Webmaster</a>
      </nav>
    </section>

    <footer>
      380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>
  </div>
</template>

<style scoped>
div.container {
  min-width: 390px;
  max-width: 780px;
  margin: 0 auto;
  background-color: white;

  header {
    img {
      display: block;
      width: 100%;
    }
  }

  section.middle {
    padding: 10px;
    background-image: url(@/assets/images/uofu_medallion_rt.gif);
    background-repeat: no-repeat;
    background-position: bottom right;

    > nav {
      text-align: center;
      font-size: 10px;
      text-transform: uppercase;

      a {
        color: black;
        border-right: 1px solid black;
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

      &.drop-down-menu {
        border: 1px solid black;
        margin-top: 10px;

        select {
          width: 100%;
        }
      }
    }
  }

  div.green-box {
    min-height: 400px;
    background-color: #C8CAAF;
    padding: 10px;
    margin: 10px;
    border-radius: 10px;

    aside {
      &.left-side {
        display: none;
      }
    }
    main{
      background-color: white;
      padding: 10px;

      img {
        width: 100%;
      }
    }
  }

  footer {
    background-color: #676E3D;
    text-align: center;
    color: white;
    font-size: 10px;
    padding: 10px;

  }

  /* Tablet and up overrides */
  @media screen and (width > 600px) {
    border: 10px solid #000;

    section.middle {
      > nav {
        text-align: right;

        &.drop-down-menu {
          display: none;
        }
      }

      div.green-box {
        padding: 20px 30px;

        aside {
          &.left-side {
            display: block;
            float: left;
            width: 30%;

            nav {
              a{
                display: block;
                text-transform: uppercase;
                font-size: 11px;
                color: black;
                border-bottom: 2px solid var(--histdeptgreen);
                text-decoration: none;
                padding: 10px 0 10px 10px;

                &:hover {
                  background-color: var(--histdeptgreen);
                  color: #fff;
                }
              }
            }
          }
        }
        main {
          float: right;
          width: 60%;
        }
      }
    }
  }
}
</style>
<a name="readme-top"></a>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/sampoate/athlete-movement">
    <img src="images/logos/logo-short.png" alt="Logo" width="80" height="80">
  </a>

<h3 align="center">Athlete Movement</h3>

  <p align="center">
    Athlete Movement
    <br />
    <a href="https://github.com/sampoate/athlete-movement"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://athlete-movement.vercel.app/">View Demo</a>
    ·
    <a href="https://github.com/sampoate/athlete-movement/issues">Report Bug</a>
    ·
    <a href="https://github.com/sampoate/athlete-movement/issues">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

[![Product Name Screen Shot][product-screenshot]](https://athlete-movement.vercel.app/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

- [![Next][next.js]][next-url]
- [![React][react.js]][react-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

First, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Prerequisites

- Node 26 (the version Vercel builds with, set in `package.json` under `engines`)
- pnpm 11, which Corepack installs from `package.json` (Node 25 and later no longer bundle Corepack)
  ```sh
  npm install --global corepack
  corepack enable
  ```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/sampoate/athlete-movement.git
   ```
2. Install packages
   ```sh
   pnpm install
   ```
3. Enter appropiate firebase credentials to .env.local
   ```sh
   NEXT_PUBLIC_FIREBASE_API_KEY
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
   NEXT_PUBLIC_FIREBASE_DATABASE_URL
   NEXT_PUBLIC_FIREBASE_PROJECT_ID
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   NEXT_PUBLIC_FIREBASE_APP_ID
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->

## Roadmap

- [ ] Improve class display UX
- [ ] Add Class Timetable
- [ ] Anything you can dream of...

See the [open issues](https://github.com/sampoate/athlete-movement/issues) for a full list of proposed features (and known issues).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Sam Poate - [@SamPoateDev](https://twitter.com/SamPoateDev) - sampoate@outlook.com

Project Link: [https://github.com/sampoate/athlete-movement](https://github.com/sampoate/athlete-movement)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[contributors-shield]: https://img.shields.io/github/contributors/sampoate/athlete-movement.svg?style=for-the-badge
[contributors-url]: https://github.com/sampoate/athlete-movement/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/sampoate/athlete-movement.svg?style=for-the-badge
[forks-url]: https://github.com/sampoate/athlete-movement/network/members
[stars-shield]: https://img.shields.io/github/stars/sampoate/athlete-movement.svg?style=for-the-badge
[stars-url]: https://github.com/sampoate/athlete-movement/stargazers
[issues-shield]: https://img.shields.io/github/issues/sampoate/athlete-movement.svg?style=for-the-badge
[issues-url]: https://github.com/sampoate/athlete-movement/issues
[license-shield]: https://img.shields.io/github/license/sampoate/athlete-movement.svg?style=for-the-badge
[license-url]: https://github.com/sampoate/athlete-movement/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/sampoate
[product-screenshot]: images/preview.jpg
[next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[next-url]: https://nextjs.org/
[react.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[react-url]: https://reactjs.org/

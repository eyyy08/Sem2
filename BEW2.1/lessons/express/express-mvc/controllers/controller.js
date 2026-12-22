exports.homePage = function (req, res) {
  res.send('Welcome to the Home Page');
};

exports.aboutPage = (req, res) => {
  res.send('Welcome to the About Page');
};

// Terminologies
// exports -> exports the singular function
// exports.*functionName* -> *functionName* serves as the name of the function

// Notice how the function resembles something you have worked with before?
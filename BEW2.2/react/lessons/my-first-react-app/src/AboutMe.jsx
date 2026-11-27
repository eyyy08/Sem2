const element = <h1>My first XML Element</h1>

const element2 = (<div><h1>This is my XML Element</h1></div>)
// if want multi line, need brackets
// XML Behaves like HTML, but if you want to use multiline, you have to use brackets.

const element3 = (<div className="myDiv" style={{paddingTop: 10}}>
    <h1 id="my-heading">This is my XML Element</h1>
    </div>)
// if want to name class, not 'class=""', is 'className=""'
// inline styling write in curly brackets, need 2 curly brackets
// ID can be declared as per HTML, but others are different
// class -> className, style -> style={{styleKey: value}}
// Above is an example

const name = "Nicholas"
const element4 = (<div className="myDiv" style={{paddingTop: 10}}>
    <h1 id="my-heading">This is my XML Element</h1>
    <h2>Hi {name}</h2>
    </div>)
// You can also add variables into your XML by just using {} curly brackets

// Another reason why we use XML, is bcs we can recycle the elements.

const anotherElement = (<div>
    {element4}
</div>)



// react function start with CAPITAL !!!!!!!

const AboutMe = () => {
  return (
    <div>
      <h2>About Me</h2>
      <p>Hello! My name is {name} and I'm a web developer.</p>
    </div>
  );
};

export default AboutMe;
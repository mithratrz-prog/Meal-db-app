function About() {
  return (
    <div className="about">
      <h1>About Country Explorer</h1>

      <p>
        This application uses the REST Countries API
        to display information about countries around
        the world.
      </p>

      <p>
        Users can search by:
      </p>

      <ul>
        <li>Country Name</li>
        <li>Capital City</li>
        <li>Country Code</li>
      </ul>
    </div>
  );
}

export default About;
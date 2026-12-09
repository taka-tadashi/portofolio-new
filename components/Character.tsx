export default function Character() {
  return (
    <>
      <div id="stagebg"></div>
      <div id="stage" aria-hidden="true">
      <svg viewBox="0 0 400 440">
        <g id="figure">
          <image href="/images/body.webp" x="33" y="0" width="333.59" height="425"/>
          <image id="arm" href="/images/arm.webp" x="111.12" y="125.00" width="56.64" height="83.98"/>
        </g>
        <g id="table"></g>
        <g id="p-build"></g>
        <g id="held"></g>
        <g id="p-tower"></g>
        <g id="lastbrick"></g>
      </svg>
      </div>
    </>
  );
}

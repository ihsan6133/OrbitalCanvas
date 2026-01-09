// // Moon geocentric in ecliptic frame
// const moon = moonposition.position(jde);

// // Convert spherical → cartesian (AU)
// const moonGeoEcl = {
//   x: moon.range * Math.cos(moon.lat) * Math.cos(moon.lon),
//   y: moon.range * Math.cos(moon.lat) * Math.sin(moon.lon),
//   z: moon.range * Math.sin(moon.lat)
// };

// // Earth heliocentric ecliptic
// const earthHelioEcl = getEarthPositionVSOP(jde);

// // Vector addition
// const moonHelioEcl = {
//   x: earthHelioEcl.x + moonGeoEcl.x,
//   y: earthHelioEcl.y + moonGeoEcl.y,
//   z: earthHelioEcl.z + moonGeoEcl.z
// };

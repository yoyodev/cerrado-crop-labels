// SPDX-License-Identifier: Apache-2.0
// See ../LICENSES/Apache-2.0.txt and ../LICENSE.md.

// MODIS EVI interpretation viewer for the Cerrado crop-label project.
// Agricultural year Y is the ending year: August of Y-1 through July of Y.
// Example: AY 2001 = 2000-08-01 through 2001-07-31.
// No additional smoothing, interpolation, gap filling or QA-band screening is applied.

// EDIT THIS POINT: [longitude, latitude] in decimal degrees, EPSG:4326.
var POINT_COORDINATES = [-47.370359, -16.75789];
var roi = ee.Geometry.Point(POINT_COORDINATES);

var eviCollection = ee.ImageCollection('MODIS/061/MOD13Q1').select('EVI');

// End dates are exclusive: August 1 includes observations dated through July 31.
var displayBlocks = [
  {firstYear: 2001, lastYear: 2006, start: '2000-08-01', end: '2006-08-01'},
  {firstYear: 2007, lastYear: 2012, start: '2006-08-01', end: '2012-08-01'},
  {firstYear: 2013, lastYear: 2018, start: '2012-08-01', end: '2018-08-01'},
  {firstYear: 2019, lastYear: 2024, start: '2018-08-01', end: '2024-08-01'}
];

// Extract the native MODIS point-containing pixel. Native scale is nominally 250 m;
// it is read from each image's projection, rather than requesting a 30 m output.
function getEviTimeSeries(collection, point) {
  var images = collection.toList(collection.size());
  return ee.FeatureCollection(images.map(function(item) {
    var image = ee.Image(item);
    var nativeProjection = image.projection();
    var values = image.reduceRegion({
      reducer: ee.Reducer.mean(),
      geometry: point,
      crs: nativeProjection,
      scale: nativeProjection.nominalScale()
    });
    return ee.Feature(null, values).set({
      date: image.date().format('YYYY-MM-dd'),
      'system:time_start': image.get('system:time_start')
    });
  })).sort('system:time_start');
}

displayBlocks.forEach(function(block) {
  var blockCollection = eviCollection.filterDate(block.start, block.end);
  var eviTimeSeries = getEviTimeSeries(blockCollection, roi);
  var title = 'Agricultural years ' + block.firstYear + '-' + block.lastYear +
    ' (Aug ' + block.start.slice(0, 4) + '-Jul ' + block.lastYear + ')';
  var eviChart = ui.Chart.feature.byFeature({
    features: eviTimeSeries,
    xProperty: 'date',
    yProperties: ['EVI']
  }).setSeriesNames(['EVI curve']).setOptions({
    title: title,
    hAxis: {title: 'Date'},
    vAxis: {title: 'EVI (raw MOD13Q1 integer values)'}
  });
  print(eviChart);
});

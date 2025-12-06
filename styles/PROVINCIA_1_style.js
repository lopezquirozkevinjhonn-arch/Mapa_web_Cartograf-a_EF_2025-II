var size = 0;
var placement = 'point';

var style_PROVINCIA_1 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "52.0px \'Open Sans\', sans-serif";
    var labelFill = "#f22a1a";
    var bufferColor = "#fafafa";
    var bufferWidth = 3.0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if (feature.get("NOMBPROV") !== null) {
        labelText = String(feature.get("NOMBPROV"));
    }
    var style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(255,157,21,0.9019607843137255)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 5.699999999999999}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];

    return style;
};

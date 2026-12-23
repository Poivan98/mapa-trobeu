var size = 0;
var placement = 'point';

var style_Corts1150_12 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "13.0px \'Segoe UI Black\', sans-serif";
    var labelFill = "#763321";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'center';
    var offsetX = 0;
    var offsetY = 0;
    var overflow = true;
    var repeat = 0;
    var placement = 'point';
    if (feature.get("Nom mapa") !== null && resolution > 0 && resolution < 560) {
        labelText = String(feature.get("Nom mapa"));
    }
    var style = [
        new ol.style.Style({
            stroke: new ol.style.Stroke({color: 'rgba(72,72,72,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.76}),
            fill: new ol.style.Fill({color: 'rgba(34,28,41,0.14901960784313725)'})
        }),
        new ol.style.Style({
            geometry: function(feature) {
                var geom = feature.getGeometry();
                if (geom.getType() === 'MultiPolygon') {
                    var polygons = geom.getPolygons();
                    var largest = polygons[0];
                    var maxArea = largest.getArea();
                    for (var i = 1; i < polygons.length; i++) {
                        var area = polygons[i].getArea();
                        if (area > maxArea) {
                            maxArea = area;
                            largest = polygons[i];
                        }
                    }
                    return largest.getInteriorPoint();
                }
                return geom.getInteriorPoint();
            },
            text: createTextStyle(feature, resolution, labelText, labelFont,
                                  labelFill, placement, bufferColor,
                                  bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
        })
    ];

    return style;
};


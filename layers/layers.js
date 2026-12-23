ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-1560456.302140, 3512304.770023, 4714932.628958, 6680572.531249]);
var wms_layers = [];


        var lyr_OSMHumanitarian_0 = new ol.layer.Tile({
            'title': 'OSM Humanitarian',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="http://www.openstreetmap.org/copyright">OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png'
            })
        });

        var lyr_ESRIWorldImagery_1 = new ol.layer.Tile({
            'title': 'ESRI World Imagery',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://wiki.openstreetmap.org/wiki/Esri">Terms & Feedback</a>',
                url: 'https://clarity.maptiles.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIShadedRelief_2 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIWorldHillshade_3 = new ol.layer.Tile({
            'title': 'ESRI World Hillshade',
            'opacity': 0.700000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/arcgis/rest/services/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}.png'
            })
        });
var format_MarsioceansMarineRegions_4 = new ol.format.GeoJSON();
var features_MarsioceansMarineRegions_4 = format_MarsioceansMarineRegions_4.readFeatures(json_MarsioceansMarineRegions_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MarsioceansMarineRegions_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MarsioceansMarineRegions_4.addFeatures(features_MarsioceansMarineRegions_4);
var lyr_MarsioceansMarineRegions_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MarsioceansMarineRegions_4, 
                style: style_MarsioceansMarineRegions_4,
                popuplayertitle: 'Mars i oceans (MarineRegions)',
                interactive: false,
                title: '<img src="styles/legend/MarsioceansMarineRegions_4.png" /> Mars i oceans (MarineRegions)'
            });
var format_Territoris1300_5 = new ol.format.GeoJSON();
var features_Territoris1300_5 = format_Territoris1300_5.readFeatures(json_Territoris1300_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Territoris1300_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Territoris1300_5.addFeatures(features_Territoris1300_5);
var lyr_Territoris1300_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Territoris1300_5, 
                style: style_Territoris1300_5,
                popuplayertitle: 'Territoris 1300',
                interactive: true,
    title: 'Territoris 1300<br />\
    <img src="styles/legend/Territoris1300_5_0.png" /> Corona d\'Aragó i vassalls<br />\
    <img src="styles/legend/Territoris1300_5_1.png" /> Regne de Mallorca<br />\
    <img src="styles/legend/Territoris1300_5_2.png" /> Regne de Sicília<br />\
    <img src="styles/legend/Territoris1300_5_3.png" /> Regne de França<br />\
    <img src="styles/legend/Territoris1300_5_4.png" /> Comtat de Provença (Anjou)<br />\
    <img src="styles/legend/Territoris1300_5_5.png" /> Estats pontificis<br />\
    <img src="styles/legend/Territoris1300_5_6.png" /> Ducat de Guiana<br />\
    <img src="styles/legend/Territoris1300_5_7.png" /> Regne de Navarra<br />\
    <img src="styles/legend/Territoris1300_5_8.png" /> Altres territoris<br />' });
var format_Territoris1250_6 = new ol.format.GeoJSON();
var features_Territoris1250_6 = format_Territoris1250_6.readFeatures(json_Territoris1250_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Territoris1250_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Territoris1250_6.addFeatures(features_Territoris1250_6);
var lyr_Territoris1250_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Territoris1250_6, 
                style: style_Territoris1250_6,
                popuplayertitle: 'Territoris 1250',
                interactive: true,
    title: 'Territoris 1250<br />\
    <img src="styles/legend/Territoris1250_6_0.png" /> Corona d\'Aragó i vassalls<br />\
    <img src="styles/legend/Territoris1250_6_1.png" /> Altres aliats de la Corona d\'Aragó<br />\
    <img src="styles/legend/Territoris1250_6_2.png" /> Regne de França<br />\
    <img src="styles/legend/Territoris1250_6_3.png" /> Comtat de Foix<br />\
    <img src="styles/legend/Territoris1250_6_4.png" /> Comtat de Provença (Anjou)<br />\
    <img src="styles/legend/Territoris1250_6_5.png" /> Ducat d\'Aquitània<br />\
    <img src="styles/legend/Territoris1250_6_6.png" /> Regne de Navarra<br />\
    <img src="styles/legend/Territoris1250_6_7.png" /> Altres territoris<br />' });
var format_Territoris1200_7 = new ol.format.GeoJSON();
var features_Territoris1200_7 = format_Territoris1200_7.readFeatures(json_Territoris1200_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Territoris1200_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Territoris1200_7.addFeatures(features_Territoris1200_7);
var lyr_Territoris1200_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Territoris1200_7, 
                style: style_Territoris1200_7,
                popuplayertitle: 'Territoris 1200',
                interactive: true,
    title: 'Territoris 1200<br />\
    <img src="styles/legend/Territoris1200_7_0.png" /> Corona d\'Aragó i vassalls<br />\
    <img src="styles/legend/Territoris1200_7_1.png" /> Altres aliats de la Corona d\'Aragó<br />\
    <img src="styles/legend/Territoris1200_7_2.png" /> Comtes de Tolosa i vassalls<br />\
    <img src="styles/legend/Territoris1200_7_3.png" /> Àrea d\'influència tolosana<br />\
    <img src="styles/legend/Territoris1200_7_4.png" /> Dominis dels Trencavell<br />\
    <img src="styles/legend/Territoris1200_7_5.png" /> Ducat d\'Aquitània<br />\
    <img src="styles/legend/Territoris1200_7_6.png" /> Regne de Navarra<br />\
    <img src="styles/legend/Territoris1200_7_7.png" /> Altres territoris<br />' });
var format_Territoris1150_8 = new ol.format.GeoJSON();
var features_Territoris1150_8 = format_Territoris1150_8.readFeatures(json_Territoris1150_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Territoris1150_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Territoris1150_8.addFeatures(features_Territoris1150_8);
var lyr_Territoris1150_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Territoris1150_8, 
                style: style_Territoris1150_8,
                popuplayertitle: 'Territoris 1150',
                interactive: true,
    title: 'Territoris 1150<br />\
    <img src="styles/legend/Territoris1150_8_0.png" /> Comtes de Barcelona i vassalls<br />\
    <img src="styles/legend/Territoris1150_8_1.png" /> Altres aliats de Barcelona<br />\
    <img src="styles/legend/Territoris1150_8_2.png" /> Comtes de Tolosa i vassalls<br />\
    <img src="styles/legend/Territoris1150_8_3.png" /> Àrea d\'influència tolosana<br />\
    <img src="styles/legend/Territoris1150_8_4.png" /> Dominis dels Trencavell<br />\
    <img src="styles/legend/Territoris1150_8_5.png" /> Ducat d\'Aquitània<br />\
    <img src="styles/legend/Territoris1150_8_6.png" /> Regne de Navarra<br />\
    <img src="styles/legend/Territoris1150_8_7.png" /> Altres territoris<br />' });
var format_Corts1300_9 = new ol.format.GeoJSON();
var features_Corts1300_9 = format_Corts1300_9.readFeatures(json_Corts1300_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corts1300_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corts1300_9.addFeatures(features_Corts1300_9);
var lyr_Corts1300_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corts1300_9, 
                style: style_Corts1300_9,
                popuplayertitle: 'Corts 1300',
                interactive: true,
                title: '<img src="styles/legend/Corts1300_9.png" /> Corts 1300'
            });
var format_Corts1250_10 = new ol.format.GeoJSON();
var features_Corts1250_10 = format_Corts1250_10.readFeatures(json_Corts1250_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corts1250_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corts1250_10.addFeatures(features_Corts1250_10);
var lyr_Corts1250_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corts1250_10, 
                style: style_Corts1250_10,
                popuplayertitle: 'Corts 1250',
                interactive: true,
                title: '<img src="styles/legend/Corts1250_10.png" /> Corts 1250'
            });
var format_Corts1200_11 = new ol.format.GeoJSON();
var features_Corts1200_11 = format_Corts1200_11.readFeatures(json_Corts1200_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corts1200_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corts1200_11.addFeatures(features_Corts1200_11);
var lyr_Corts1200_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corts1200_11, 
                style: style_Corts1200_11,
                popuplayertitle: 'Corts 1200',
                interactive: true,
                title: '<img src="styles/legend/Corts1200_11.png" /> Corts 1200'
            });
var format_Corts1150_12 = new ol.format.GeoJSON();
var features_Corts1150_12 = format_Corts1150_12.readFeatures(json_Corts1150_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corts1150_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corts1150_12.addFeatures(features_Corts1150_12);
var lyr_Corts1150_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corts1150_12, 
                style: style_Corts1150_12,
                popuplayertitle: 'Corts 1150',
                interactive: true,
                title: '<img src="styles/legend/Corts1150_12.png" /> Corts 1150'
            });
var format_Trobadors1300_13 = new ol.format.GeoJSON();
var features_Trobadors1300_13 = format_Trobadors1300_13.readFeatures(json_Trobadors1300_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trobadors1300_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trobadors1300_13.addFeatures(features_Trobadors1300_13);
cluster_Trobadors1300_13 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Trobadors1300_13
});
var lyr_Trobadors1300_13 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Trobadors1300_13, 
                style: style_Trobadors1300_13,
                popuplayertitle: 'Trobadors 1300',
                interactive: true,
                title: '<img src="styles/legend/Trobadors1300_13.png" /> Trobadors 1300'
            });
var format_Trobadors1250_14 = new ol.format.GeoJSON();
var features_Trobadors1250_14 = format_Trobadors1250_14.readFeatures(json_Trobadors1250_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trobadors1250_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trobadors1250_14.addFeatures(features_Trobadors1250_14);
cluster_Trobadors1250_14 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Trobadors1250_14
});
var lyr_Trobadors1250_14 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Trobadors1250_14, 
                style: style_Trobadors1250_14,
                popuplayertitle: 'Trobadors 1250',
                interactive: true,
                title: '<img src="styles/legend/Trobadors1250_14.png" /> Trobadors 1250'
            });
var format_Trobadors1200_15 = new ol.format.GeoJSON();
var features_Trobadors1200_15 = format_Trobadors1200_15.readFeatures(json_Trobadors1200_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trobadors1200_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trobadors1200_15.addFeatures(features_Trobadors1200_15);
cluster_Trobadors1200_15 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Trobadors1200_15
});
var lyr_Trobadors1200_15 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Trobadors1200_15, 
                style: style_Trobadors1200_15,
                popuplayertitle: 'Trobadors 1200',
                interactive: true,
                title: '<img src="styles/legend/Trobadors1200_15.png" /> Trobadors 1200'
            });
var format_Trobadors1150_16 = new ol.format.GeoJSON();
var features_Trobadors1150_16 = format_Trobadors1150_16.readFeatures(json_Trobadors1150_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trobadors1150_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trobadors1150_16.addFeatures(features_Trobadors1150_16);
cluster_Trobadors1150_16 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Trobadors1150_16
});
var lyr_Trobadors1150_16 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Trobadors1150_16, 
                style: style_Trobadors1150_16,
                popuplayertitle: 'Trobadors 1150',
                interactive: true,
                title: '<img src="styles/legend/Trobadors1150_16.png" /> Trobadors 1150'
            });
var format_TopnimsdelaCoronadArag_17 = new ol.format.GeoJSON();
var features_TopnimsdelaCoronadArag_17 = format_TopnimsdelaCoronadArag_17.readFeatures(json_TopnimsdelaCoronadArag_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TopnimsdelaCoronadArag_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TopnimsdelaCoronadArag_17.addFeatures(features_TopnimsdelaCoronadArag_17);
cluster_TopnimsdelaCoronadArag_17 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_TopnimsdelaCoronadArag_17
});
var lyr_TopnimsdelaCoronadArag_17 = new ol.layer.Vector({
                declutter: false,
                source:cluster_TopnimsdelaCoronadArag_17, 
                style: style_TopnimsdelaCoronadArag_17,
                popuplayertitle: 'Topònims de la Corona d\'Aragó',
                interactive: true,
                title: '<img src="styles/legend/TopnimsdelaCoronadArag_17.png" /> Topònims de la Corona d\'Aragó'
            });
var group_Topnimscitats = new ol.layer.Group({
                                layers: [lyr_TopnimsdelaCoronadArag_17,],
                                fold: 'open',
                                title: 'Topònims citats'});
var group_Origendelstrobadors = new ol.layer.Group({
                                layers: [lyr_Trobadors1300_13,lyr_Trobadors1250_14,lyr_Trobadors1200_15,lyr_Trobadors1150_16,],
                                fold: 'open',
                                title: 'Origen dels trobadors'});
var group_Corts = new ol.layer.Group({
                                layers: [lyr_Corts1300_9,lyr_Corts1250_10,lyr_Corts1200_11,lyr_Corts1150_12,],
                                fold: 'open',
                                title: 'Corts'});
var group_Territoris = new ol.layer.Group({
                                layers: [lyr_Territoris1300_5,lyr_Territoris1250_6,lyr_Territoris1200_7,lyr_Territoris1150_8,],
                                fold: 'close',
                                title: 'Territoris'});
var group_Mapesbase = new ol.layer.Group({
                                layers: [lyr_OSMHumanitarian_0,lyr_ESRIWorldImagery_1,lyr_ESRIShadedRelief_2,lyr_ESRIWorldHillshade_3,lyr_MarsioceansMarineRegions_4,],
                                fold: 'open',
                                title: 'Mapes base'});

lyr_OSMHumanitarian_0.setVisible(false);lyr_ESRIWorldImagery_1.setVisible(false);lyr_ESRIShadedRelief_2.setVisible(true);lyr_ESRIWorldHillshade_3.setVisible(false);lyr_MarsioceansMarineRegions_4.setVisible(false);lyr_Territoris1300_5.setVisible(false);lyr_Territoris1250_6.setVisible(false);lyr_Territoris1200_7.setVisible(false);lyr_Territoris1150_8.setVisible(true);lyr_Corts1300_9.setVisible(false);lyr_Corts1250_10.setVisible(false);lyr_Corts1200_11.setVisible(false);lyr_Corts1150_12.setVisible(false);lyr_Trobadors1300_13.setVisible(false);lyr_Trobadors1250_14.setVisible(false);lyr_Trobadors1200_15.setVisible(false);lyr_Trobadors1150_16.setVisible(false);lyr_TopnimsdelaCoronadArag_17.setVisible(false);
var layersList = [group_Mapesbase,group_Territoris,group_Corts,group_Origendelstrobadors,group_Topnimscitats];
lyr_MarsioceansMarineRegions_4.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'latitude': 'latitude', 'longitude': 'longitude', 'min_Y': 'min_Y', 'min_X': 'min_X', 'max_Y': 'max_Y', 'max_X': 'max_X', 'area_km2': 'area_km2', });
lyr_Territoris1300_5.set('fieldAliases', {'id': 'id', 'pk_uid': 'pk_uid', 'Nom': 'Nom', 'Num_Aut': 'Num_Aut', 'Color': 'Color', 'Facció': 'Facció', });
lyr_Territoris1250_6.set('fieldAliases', {'id': 'id', 'pk_uid': 'pk_uid', 'Nom': 'Nom', 'Num_Aut': 'Num_Aut', 'Color': 'Color', 'Facció': 'Facció', });
lyr_Territoris1200_7.set('fieldAliases', {'id': 'id', 'pk_uid': 'pk_uid', 'Nom': 'Nom', 'Num_Aut': 'Num_Aut', 'Color': 'Color', 'Facció': 'Facció', });
lyr_Territoris1150_8.set('fieldAliases', {'id': 'id', 'pk_uid': 'pk_uid', 'Nom': 'Nom', 'Nun_Aut': 'Nun_Aut', 'Color': 'Color', 'Facció': 'Facció', });
lyr_Corts1300_9.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Cort': 'Cort', 'Nom mapa': 'Nom mapa', 'Titulars': 'Titulars', 'Trobadors': 'Trobadors', 'Prov': 'Prov', 'Narpan DB': 'Narpan DB', });
lyr_Corts1250_10.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Cort': 'Cort', 'Nom mapa': 'Nom mapa', 'Titulars': 'Titulars', 'Trobadors': 'Trobadors', 'Prov': 'Prov', 'Narpan DB': 'Narpan DB', });
lyr_Corts1200_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Cort': 'Cort', 'Nom mapa': 'Nom mapa', 'Titulars': 'Titulars', 'Trobadors': 'Trobadors', 'Prov': 'Prov', 'Narpan DB': 'Narpan DB', });
lyr_Corts1150_12.set('fieldAliases', {'fid': 'fid', 'Cort': 'Cort', 'Nom mapa': 'Nom mapa', 'id': 'id', 'Titulars': 'Titulars', 'Trobadors': 'Trobadors', 'Prov': 'Prov', 'Narpan DB': 'Narpan DB', });
lyr_Trobadors1300_13.set('fieldAliases', {'pk_uid': 'pk_uid', 'pk_territo': 'pk_territo', 'Id_autor': 'Id_autor', 'Autor': 'Autor', 'BdT': 'BdT', 'Generació': 'Generació', 'Període_c': 'Període_c', 'Narpan DB': 'Narpan DB', 'topònims_': 'topònims_', 'Origen': 'Origen', 'Font': 'Font', 'Cort 1': 'Cort 1', 'Cort 2': 'Cort 2', 'Cort 3': 'Cort 3', 'Cort 4': 'Cort 4', 'Cort 5': 'Cort 5', 'top_nom_1': 'top_nom_1', 'top_geo_1': 'top_geo_1', 'top_nom_2': 'top_nom_2', 'top_geo_2': 'top_geo_2', 'top_nom_3': 'top_nom_3', 'top_geo_3': 'top_geo_3', 'top_nom_4': 'top_nom_4', 'top_geo_4': 'top_geo_4', 'top_nom_5': 'top_nom_5', 'top_geo_5': 'top_geo_5', 'Observ.': 'Observ.', 'cort_id_1': 'cort_id_1', 'cort_id_2': 'cort_id_2', 'cort_id_3': 'cort_id_3', 'cort_id_4': 'cort_id_4', 'cort_id_5': 'cort_id_5', });
lyr_Trobadors1250_14.set('fieldAliases', {'pk_uid': 'pk_uid', 'pk_territo': 'pk_territo', 'Id_autor': 'Id_autor', 'Autor': 'Autor', 'BdT': 'BdT', 'Generació': 'Generació', 'Període_c': 'Període_c', 'Narpan DB': 'Narpan DB', 'topònims_': 'topònims_', 'Origen': 'Origen', 'Font': 'Font', 'Cort 1': 'Cort 1', 'Cort 2': 'Cort 2', 'Cort 3': 'Cort 3', 'Cort 4': 'Cort 4', 'Cort 5': 'Cort 5', 'top_nom_1': 'top_nom_1', 'top_geo_1': 'top_geo_1', 'top_nom_2': 'top_nom_2', 'top_geo_2': 'top_geo_2', 'top_nom_3': 'top_nom_3', 'top_geo_3': 'top_geo_3', 'top_nom_4': 'top_nom_4', 'top_geo_4': 'top_geo_4', 'top_nom_5': 'top_nom_5', 'top_geo_5': 'top_geo_5', 'Observ.': 'Observ.', 'cort_id_1': 'cort_id_1', 'cort_id_2': 'cort_id_2', 'cort_id_3': 'cort_id_3', 'cort_id_4': 'cort_id_4', 'cort_id_5': 'cort_id_5', });
lyr_Trobadors1200_15.set('fieldAliases', {'pk_uid': 'pk_uid', 'pk_territo': 'pk_territo', 'Id_autor': 'Id_autor', 'Autor': 'Autor', 'BdT': 'BdT', 'Generació': 'Generació', 'Període_c': 'Període_c', 'Narpan DB': 'Narpan DB', 'topònims_': 'topònims_', 'Origen': 'Origen', 'Font': 'Font', 'Cort 1': 'Cort 1', 'Cort 2': 'Cort 2', 'Cort 3': 'Cort 3', 'Cort 4': 'Cort 4', 'Cort 5': 'Cort 5', 'top_nom_1': 'top_nom_1', 'top_geo_1': 'top_geo_1', 'top_nom_2': 'top_nom_2', 'top_geo_2': 'top_geo_2', 'top_nom_3': 'top_nom_3', 'top_geo_3': 'top_geo_3', 'top_nom_4': 'top_nom_4', 'top_geo_4': 'top_geo_4', 'top_nom_5': 'top_nom_5', 'top_geo_5': 'top_geo_5', 'Observ.': 'Observ.', 'Imatge': 'Imatge', 'Font img': 'Font img', 'cort_id_1': 'cort_id_1', 'cort_id_2': 'cort_id_2', 'cort_id_3': 'cort_id_3', 'cort_id_4': 'cort_id_4', 'cort_id_5': 'cort_id_5', });
lyr_Trobadors1150_16.set('fieldAliases', {'pk_uid': 'pk_uid', 'pk_territo': 'pk_territo', 'Id_autor': 'Id_autor', 'Autor': 'Autor', 'BdT': 'BdT', 'Generació': 'Generació', 'Període_c': 'Període_c', 'Narpan DB': 'Narpan DB', 'topònims_': 'topònims_', 'Origen': 'Origen', 'Font': 'Font', 'Cort 1': 'Cort 1', 'Cort 2': 'Cort 2', 'Cort 3': 'Cort 3', 'Cort 4': 'Cort 4', 'Cort 5': 'Cort 5', 'top_nom_1': 'top_nom_1', 'top_geo_1': 'top_geo_1', 'top_nom_2': 'top_nom_2', 'top_geo_2': 'top_geo_2', 'top_nom_3': 'top_nom_3', 'top_geo_3': 'top_geo_3', 'top_nom_4': 'top_nom_4', 'top_geo_4': 'top_geo_4', 'top_nom_5': 'top_nom_5', 'top_geo_5': 'top_geo_5', 'Observ.': 'Observ.', 'Imatge': 'Imatge', 'Font img': 'Font img', 'cort_id_1': 'cort_id_1', 'cort_id_2': 'cort_id_2', 'cort_id_3': 'cort_id_3', 'cort_id_4': 'cort_id_4', 'cort_id_5': 'cort_id_5', });
lyr_TopnimsdelaCoronadArag_17.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Link': 'Link', 'link_1': 'link_1', 'Forma documentada': 'Forma documentada', 'Nom actual': 'Nom actual', 'Trobadors': 'Trobadors', 'Nom_mapa': 'Nom_mapa', });
lyr_MarsioceansMarineRegions_4.set('fieldImages', {'fid': '', 'name': '', 'latitude': '', 'longitude': '', 'min_Y': '', 'min_X': '', 'max_Y': '', 'max_X': '', 'area_km2': '', });
lyr_Territoris1300_5.set('fieldImages', {'id': 'TextEdit', 'pk_uid': 'TextEdit', 'Nom': 'TextEdit', 'Num_Aut': 'Range', 'Color': 'TextEdit', 'Facció': 'TextEdit', });
lyr_Territoris1250_6.set('fieldImages', {'id': 'TextEdit', 'pk_uid': 'TextEdit', 'Nom': 'TextEdit', 'Num_Aut': 'Range', 'Color': 'TextEdit', 'Facció': 'TextEdit', });
lyr_Territoris1200_7.set('fieldImages', {'id': 'TextEdit', 'pk_uid': 'TextEdit', 'Nom': 'TextEdit', 'Num_Aut': 'Range', 'Color': 'TextEdit', 'Facció': 'TextEdit', });
lyr_Territoris1150_8.set('fieldImages', {'id': 'TextEdit', 'pk_uid': 'TextEdit', 'Nom': 'TextEdit', 'Nun_Aut': 'Range', 'Color': 'TextEdit', 'Facció': 'TextEdit', });
lyr_Corts1300_9.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Cort': 'TextEdit', 'Nom mapa': 'TextEdit', 'Titulars': 'TextEdit', 'Trobadors': 'TextEdit', 'Prov': 'TextEdit', 'Narpan DB': 'TextEdit', });
lyr_Corts1250_10.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Cort': 'TextEdit', 'Nom mapa': 'TextEdit', 'Titulars': 'TextEdit', 'Trobadors': 'TextEdit', 'Prov': 'TextEdit', 'Narpan DB': 'TextEdit', });
lyr_Corts1200_11.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Cort': 'TextEdit', 'Nom mapa': 'TextEdit', 'Titulars': 'TextEdit', 'Trobadors': 'TextEdit', 'Prov': 'TextEdit', 'Narpan DB': 'TextEdit', });
lyr_Corts1150_12.set('fieldImages', {'fid': 'TextEdit', 'Cort': 'TextEdit', 'Nom mapa': 'TextEdit', 'id': 'TextEdit', 'Titulars': 'TextEdit', 'Trobadors': 'TextEdit', 'Prov': 'TextEdit', 'Narpan DB': 'TextEdit', });
lyr_Trobadors1300_13.set('fieldImages', {'pk_uid': 'Range', 'pk_territo': 'TextEdit', 'Id_autor': 'TextEdit', 'Autor': 'TextEdit', 'BdT': 'TextEdit', 'Generació': 'TextEdit', 'Període_c': 'TextEdit', 'Narpan DB': 'TextEdit', 'topònims_': 'TextEdit', 'Origen': 'TextEdit', 'Font': 'TextEdit', 'Cort 1': 'TextEdit', 'Cort 2': 'TextEdit', 'Cort 3': 'TextEdit', 'Cort 4': 'TextEdit', 'Cort 5': 'TextEdit', 'top_nom_1': 'TextEdit', 'top_geo_1': 'TextEdit', 'top_nom_2': 'TextEdit', 'top_geo_2': 'TextEdit', 'top_nom_3': 'TextEdit', 'top_geo_3': 'TextEdit', 'top_nom_4': 'TextEdit', 'top_geo_4': 'TextEdit', 'top_nom_5': 'TextEdit', 'top_geo_5': 'TextEdit', 'Observ.': 'TextEdit', 'cort_id_1': 'TextEdit', 'cort_id_2': 'TextEdit', 'cort_id_3': 'TextEdit', 'cort_id_4': 'TextEdit', 'cort_id_5': 'TextEdit', });
lyr_Trobadors1250_14.set('fieldImages', {'pk_uid': 'Range', 'pk_territo': 'TextEdit', 'Id_autor': 'TextEdit', 'Autor': 'TextEdit', 'BdT': 'TextEdit', 'Generació': 'TextEdit', 'Període_c': 'TextEdit', 'Narpan DB': 'TextEdit', 'topònims_': 'TextEdit', 'Origen': 'TextEdit', 'Font': 'TextEdit', 'Cort 1': 'TextEdit', 'Cort 2': 'TextEdit', 'Cort 3': 'TextEdit', 'Cort 4': 'TextEdit', 'Cort 5': 'TextEdit', 'top_nom_1': 'TextEdit', 'top_geo_1': 'TextEdit', 'top_nom_2': 'TextEdit', 'top_geo_2': 'TextEdit', 'top_nom_3': 'TextEdit', 'top_geo_3': 'TextEdit', 'top_nom_4': 'TextEdit', 'top_geo_4': 'TextEdit', 'top_nom_5': 'TextEdit', 'top_geo_5': 'TextEdit', 'Observ.': 'TextEdit', 'cort_id_1': 'TextEdit', 'cort_id_2': 'TextEdit', 'cort_id_3': 'TextEdit', 'cort_id_4': 'TextEdit', 'cort_id_5': 'TextEdit', });
lyr_Trobadors1200_15.set('fieldImages', {'pk_uid': 'Range', 'pk_territo': 'TextEdit', 'Id_autor': 'TextEdit', 'Autor': 'TextEdit', 'BdT': 'TextEdit', 'Generació': 'TextEdit', 'Període_c': 'TextEdit', 'Narpan DB': 'TextEdit', 'topònims_': 'TextEdit', 'Origen': 'TextEdit', 'Font': 'TextEdit', 'Cort 1': 'TextEdit', 'Cort 2': 'TextEdit', 'Cort 3': 'TextEdit', 'Cort 4': 'TextEdit', 'Cort 5': 'TextEdit', 'top_nom_1': 'TextEdit', 'top_geo_1': 'TextEdit', 'top_nom_2': 'TextEdit', 'top_geo_2': 'TextEdit', 'top_nom_3': 'TextEdit', 'top_geo_3': 'TextEdit', 'top_nom_4': 'TextEdit', 'top_geo_4': 'TextEdit', 'top_nom_5': 'TextEdit', 'top_geo_5': 'TextEdit', 'Observ.': 'TextEdit', 'Imatge': 'ExternalResource', 'Font img': 'TextEdit', 'cort_id_1': 'TextEdit', 'cort_id_2': 'TextEdit', 'cort_id_3': 'TextEdit', 'cort_id_4': 'TextEdit', 'cort_id_5': 'TextEdit', });
lyr_Trobadors1150_16.set('fieldImages', {'pk_uid': 'Range', 'pk_territo': 'TextEdit', 'Id_autor': 'TextEdit', 'Autor': 'TextEdit', 'BdT': 'TextEdit', 'Generació': 'TextEdit', 'Període_c': 'TextEdit', 'Narpan DB': 'TextEdit', 'topònims_': 'TextEdit', 'Origen': 'TextEdit', 'Font': 'TextEdit', 'Cort 1': 'TextEdit', 'Cort 2': 'TextEdit', 'Cort 3': 'TextEdit', 'Cort 4': 'TextEdit', 'Cort 5': 'TextEdit', 'top_nom_1': 'TextEdit', 'top_geo_1': 'TextEdit', 'top_nom_2': 'TextEdit', 'top_geo_2': 'TextEdit', 'top_nom_3': 'TextEdit', 'top_geo_3': 'TextEdit', 'top_nom_4': 'TextEdit', 'top_geo_4': 'TextEdit', 'top_nom_5': 'TextEdit', 'top_geo_5': 'TextEdit', 'Observ.': 'TextEdit', 'Imatge': 'ExternalResource', 'Font img': 'TextEdit', 'cort_id_1': 'TextEdit', 'cort_id_2': 'TextEdit', 'cort_id_3': 'TextEdit', 'cort_id_4': 'TextEdit', 'cort_id_5': 'TextEdit', });
lyr_TopnimsdelaCoronadArag_17.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Link': 'Range', 'link_1': 'TextEdit', 'Forma documentada': 'TextEdit', 'Nom actual': 'TextEdit', 'Trobadors': 'TextEdit', 'Nom_mapa': 'TextEdit', });
lyr_MarsioceansMarineRegions_4.set('fieldLabels', {'fid': 'no label', 'name': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'min_Y': 'no label', 'min_X': 'no label', 'max_Y': 'no label', 'max_X': 'no label', 'area_km2': 'no label', });
lyr_Territoris1300_5.set('fieldLabels', {'id': 'hidden field', 'pk_uid': 'hidden field', 'Nom': 'inline label - visible with data', 'Num_Aut': 'hidden field', 'Color': 'hidden field', 'Facció': 'inline label - visible with data', });
lyr_Territoris1250_6.set('fieldLabels', {'id': 'hidden field', 'pk_uid': 'hidden field', 'Nom': 'inline label - visible with data', 'Num_Aut': 'hidden field', 'Color': 'hidden field', 'Facció': 'inline label - visible with data', });
lyr_Territoris1200_7.set('fieldLabels', {'id': 'hidden field', 'pk_uid': 'hidden field', 'Nom': 'inline label - visible with data', 'Num_Aut': 'hidden field', 'Color': 'hidden field', 'Facció': 'inline label - visible with data', });
lyr_Territoris1150_8.set('fieldLabels', {'id': 'hidden field', 'pk_uid': 'hidden field', 'Nom': 'inline label - visible with data', 'Nun_Aut': 'hidden field', 'Color': 'hidden field', 'Facció': 'inline label - visible with data', });
lyr_Corts1300_9.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Cort': 'inline label - visible with data', 'Nom mapa': 'hidden field', 'Titulars': 'inline label - visible with data', 'Trobadors': 'inline label - visible with data', 'Prov': 'hidden field', 'Narpan DB': 'inline label - visible with data', });
lyr_Corts1250_10.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Cort': 'inline label - visible with data', 'Nom mapa': 'hidden field', 'Titulars': 'inline label - visible with data', 'Trobadors': 'inline label - visible with data', 'Prov': 'hidden field', 'Narpan DB': 'inline label - visible with data', });
lyr_Corts1200_11.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Cort': 'inline label - visible with data', 'Nom mapa': 'hidden field', 'Titulars': 'inline label - visible with data', 'Trobadors': 'inline label - visible with data', 'Prov': 'hidden field', 'Narpan DB': 'inline label - visible with data', });
lyr_Corts1150_12.set('fieldLabels', {'fid': 'hidden field', 'Cort': 'inline label - visible with data', 'Nom mapa': 'hidden field', 'id': 'hidden field', 'Titulars': 'inline label - visible with data', 'Trobadors': 'inline label - visible with data', 'Prov': 'hidden field', 'Narpan DB': 'inline label - visible with data', });
lyr_Trobadors1300_13.set('fieldLabels', {'pk_uid': 'hidden field', 'pk_territo': 'hidden field', 'Id_autor': 'hidden field', 'Autor': 'inline label - visible with data', 'BdT': 'inline label - visible with data', 'Generació': 'inline label - visible with data', 'Període_c': 'hidden field', 'Narpan DB': 'inline label - visible with data', 'topònims_': 'hidden field', 'Origen': 'inline label - visible with data', 'Font': 'inline label - visible with data', 'Cort 1': 'inline label - visible with data', 'Cort 2': 'inline label - visible with data', 'Cort 3': 'inline label - visible with data', 'Cort 4': 'inline label - visible with data', 'Cort 5': 'inline label - visible with data', 'top_nom_1': 'hidden field', 'top_geo_1': 'hidden field', 'top_nom_2': 'hidden field', 'top_geo_2': 'hidden field', 'top_nom_3': 'hidden field', 'top_geo_3': 'hidden field', 'top_nom_4': 'hidden field', 'top_geo_4': 'hidden field', 'top_nom_5': 'hidden field', 'top_geo_5': 'hidden field', 'Observ.': 'inline label - visible with data', 'cort_id_1': 'hidden field', 'cort_id_2': 'hidden field', 'cort_id_3': 'hidden field', 'cort_id_4': 'hidden field', 'cort_id_5': 'hidden field', });
lyr_Trobadors1250_14.set('fieldLabels', {'pk_uid': 'hidden field', 'pk_territo': 'hidden field', 'Id_autor': 'hidden field', 'Autor': 'inline label - visible with data', 'BdT': 'inline label - visible with data', 'Generació': 'inline label - visible with data', 'Període_c': 'hidden field', 'Narpan DB': 'inline label - visible with data', 'topònims_': 'hidden field', 'Origen': 'inline label - visible with data', 'Font': 'inline label - visible with data', 'Cort 1': 'inline label - visible with data', 'Cort 2': 'inline label - visible with data', 'Cort 3': 'inline label - visible with data', 'Cort 4': 'inline label - visible with data', 'Cort 5': 'inline label - visible with data', 'top_nom_1': 'hidden field', 'top_geo_1': 'hidden field', 'top_nom_2': 'hidden field', 'top_geo_2': 'hidden field', 'top_nom_3': 'hidden field', 'top_geo_3': 'hidden field', 'top_nom_4': 'hidden field', 'top_geo_4': 'hidden field', 'top_nom_5': 'hidden field', 'top_geo_5': 'hidden field', 'Observ.': 'inline label - visible with data', 'cort_id_1': 'hidden field', 'cort_id_2': 'hidden field', 'cort_id_3': 'hidden field', 'cort_id_4': 'hidden field', 'cort_id_5': 'hidden field', });
lyr_Trobadors1200_15.set('fieldLabels', {'pk_uid': 'hidden field', 'pk_territo': 'hidden field', 'Id_autor': 'hidden field', 'Autor': 'inline label - visible with data', 'BdT': 'inline label - visible with data', 'Generació': 'inline label - visible with data', 'Període_c': 'hidden field', 'Narpan DB': 'inline label - visible with data', 'topònims_': 'hidden field', 'Origen': 'inline label - visible with data', 'Font': 'inline label - visible with data', 'Cort 1': 'inline label - visible with data', 'Cort 2': 'inline label - visible with data', 'Cort 3': 'inline label - visible with data', 'Cort 4': 'inline label - visible with data', 'Cort 5': 'inline label - visible with data', 'top_nom_1': 'hidden field', 'top_geo_1': 'hidden field', 'top_nom_2': 'hidden field', 'top_geo_2': 'hidden field', 'top_nom_3': 'hidden field', 'top_geo_3': 'hidden field', 'top_nom_4': 'hidden field', 'top_geo_4': 'hidden field', 'top_nom_5': 'hidden field', 'top_geo_5': 'hidden field', 'Observ.': 'inline label - visible with data', 'Imatge': 'inline label - visible with data', 'Font img': 'inline label - visible with data', 'cort_id_1': 'hidden field', 'cort_id_2': 'hidden field', 'cort_id_3': 'hidden field', 'cort_id_4': 'hidden field', 'cort_id_5': 'hidden field', });
lyr_Trobadors1150_16.set('fieldLabels', {'pk_uid': 'hidden field', 'pk_territo': 'hidden field', 'Id_autor': 'hidden field', 'Autor': 'inline label - visible with data', 'BdT': 'inline label - visible with data', 'Generació': 'inline label - visible with data', 'Període_c': 'hidden field', 'Narpan DB': 'inline label - visible with data', 'topònims_': 'hidden field', 'Origen': 'inline label - visible with data', 'Font': 'inline label - visible with data', 'Cort 1': 'inline label - visible with data', 'Cort 2': 'inline label - visible with data', 'Cort 3': 'inline label - visible with data', 'Cort 4': 'inline label - visible with data', 'Cort 5': 'inline label - visible with data', 'top_nom_1': 'hidden field', 'top_geo_1': 'hidden field', 'top_nom_2': 'hidden field', 'top_geo_2': 'hidden field', 'top_nom_3': 'hidden field', 'top_geo_3': 'hidden field', 'top_nom_4': 'hidden field', 'top_geo_4': 'hidden field', 'top_nom_5': 'hidden field', 'top_geo_5': 'hidden field', 'Observ.': 'inline label - visible with data', 'Imatge': 'inline label - visible with data', 'Font img': 'inline label - visible with data', 'cort_id_1': 'hidden field', 'cort_id_2': 'hidden field', 'cort_id_3': 'hidden field', 'cort_id_4': 'hidden field', 'cort_id_5': 'hidden field', });
lyr_TopnimsdelaCoronadArag_17.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Link': 'hidden field', 'link_1': 'hidden field', 'Forma documentada': 'inline label - visible with data', 'Nom actual': 'inline label - visible with data', 'Trobadors': 'inline label - visible with data', 'Nom_mapa': 'hidden field', });
lyr_TopnimsdelaCoronadArag_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
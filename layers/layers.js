var wms_layers = [];

var format_DEPARTAMENTO_0 = new ol.format.GeoJSON();
var features_DEPARTAMENTO_0 = format_DEPARTAMENTO_0.readFeatures(json_DEPARTAMENTO_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DEPARTAMENTO_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DEPARTAMENTO_0.addFeatures(features_DEPARTAMENTO_0);
var lyr_DEPARTAMENTO_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DEPARTAMENTO_0, 
                style: style_DEPARTAMENTO_0,
                popuplayertitle: 'DEPARTAMENTO',
                interactive: true,
                title: '<img src="styles/legend/DEPARTAMENTO_0.png" /> DEPARTAMENTO'
            });
var format_PROVINCIA_1 = new ol.format.GeoJSON();
var features_PROVINCIA_1 = format_PROVINCIA_1.readFeatures(json_PROVINCIA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROVINCIA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROVINCIA_1.addFeatures(features_PROVINCIA_1);
var lyr_PROVINCIA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROVINCIA_1, 
                style: style_PROVINCIA_1,
                popuplayertitle: 'PROVINCIA',
                interactive: true,
                title: '<img src="styles/legend/PROVINCIA_1.png" /> PROVINCIA'
            });
var format_IE_HUAURA_2 = new ol.format.GeoJSON();
var features_IE_HUAURA_2 = format_IE_HUAURA_2.readFeatures(json_IE_HUAURA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IE_HUAURA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IE_HUAURA_2.addFeatures(features_IE_HUAURA_2);
var lyr_IE_HUAURA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IE_HUAURA_2, 
                style: style_IE_HUAURA_2,
                popuplayertitle: 'I.E_HUAURA',
                interactive: true,
                title: '<img src="styles/legend/IE_HUAURA_2.png" /> I.E_HUAURA'
            });
var format_DISTRITOS_HUAURA_3 = new ol.format.GeoJSON();
var features_DISTRITOS_HUAURA_3 = format_DISTRITOS_HUAURA_3.readFeatures(json_DISTRITOS_HUAURA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DISTRITOS_HUAURA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DISTRITOS_HUAURA_3.addFeatures(features_DISTRITOS_HUAURA_3);
var lyr_DISTRITOS_HUAURA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DISTRITOS_HUAURA_3, 
                style: style_DISTRITOS_HUAURA_3,
                popuplayertitle: 'DISTRITOS_HUAURA',
                interactive: true,
                title: '<img src="styles/legend/DISTRITOS_HUAURA_3.png" /> DISTRITOS_HUAURA'
            });
var lyr_Pendientes_Huaura_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Pendientes_Huaura<br />\
    <img src="styles/legend/Pendientes_Huaura_4_0.png" /> <= 12.7628<br />\
    <img src="styles/legend/Pendientes_Huaura_4_1.png" /> 12.7628 - 25.5257<br />\
    <img src="styles/legend/Pendientes_Huaura_4_2.png" /> 25.5257 - 38.2885<br />\
    <img src="styles/legend/Pendientes_Huaura_4_3.png" /> 38.2885 - 51.0514<br />\
    <img src="styles/legend/Pendientes_Huaura_4_4.png" /> 51.0514 - 63.8142<br />\
    <img src="styles/legend/Pendientes_Huaura_4_5.png" /> 63.8142 - 76.5770<br />\
    <img src="styles/legend/Pendientes_Huaura_4_6.png" /> > 76.5770<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Pendientes_Huaura_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8650026.616779, -1283277.609406, -8522376.156633, -1186375.424921]
        })
    });
var format_Distrito_DEM_5 = new ol.format.GeoJSON();
var features_Distrito_DEM_5 = format_Distrito_DEM_5.readFeatures(json_Distrito_DEM_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distrito_DEM_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distrito_DEM_5.addFeatures(features_Distrito_DEM_5);
var lyr_Distrito_DEM_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distrito_DEM_5, 
                style: style_Distrito_DEM_5,
                popuplayertitle: 'Distrito_DEM',
                interactive: true,
                title: '<img src="styles/legend/Distrito_DEM_5.png" /> Distrito_DEM'
            });

lyr_DEPARTAMENTO_0.setVisible(true);lyr_PROVINCIA_1.setVisible(true);lyr_IE_HUAURA_2.setVisible(true);lyr_DISTRITOS_HUAURA_3.setVisible(true);lyr_Pendientes_Huaura_4.setVisible(true);lyr_Distrito_DEM_5.setVisible(true);
var layersList = [lyr_DEPARTAMENTO_0,lyr_PROVINCIA_1,lyr_IE_HUAURA_2,lyr_DISTRITOS_HUAURA_3,lyr_Pendientes_Huaura_4,lyr_Distrito_DEM_5];
lyr_DEPARTAMENTO_0.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'VIDEOS': 'VIDEOS', 'WIKIPEDIA': 'WIKIPEDIA', 'IMAGENES': 'IMAGENES', });
lyr_PROVINCIA_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_IE_HUAURA_2.set('fieldAliases', {'fid': 'fid', 'CODLOCAL': 'CODLOCAL', 'NOMCPSIG': 'NOMCPSIG', 'FUENTE_LOC': 'FUENTE_LOC', 'FTE_LOCD': 'FTE_LOCD', 'X_LONGITUD': 'X_LONGITUD', 'Y_LATITUD': 'Y_LATITUD', 'CORD_YX': 'CORD_YX', 'NALT_LOCAL': 'NALT_LOCAL', 'CEN_EDU_L': 'CEN_EDU_L', 'CODCPSIG': 'CODCPSIG', });
lyr_DISTRITOS_HUAURA_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'NOMBDIST', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'VIDEOS': 'VIDEOS', 'FOTOS': 'FOTOS', });
lyr_Distrito_DEM_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'NOMBDIST', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', });
lyr_DEPARTAMENTO_0.set('fieldImages', {'fid': 'TextEdit', 'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', 'VIDEOS': 'TextEdit', 'WIKIPEDIA': 'TextEdit', 'IMAGENES': 'TextEdit', });
lyr_PROVINCIA_1.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', });
lyr_IE_HUAURA_2.set('fieldImages', {'fid': 'TextEdit', 'CODLOCAL': 'TextEdit', 'NOMCPSIG': 'TextEdit', 'FUENTE_LOC': 'TextEdit', 'FTE_LOCD': 'TextEdit', 'X_LONGITUD': 'TextEdit', 'Y_LATITUD': 'TextEdit', 'CORD_YX': 'TextEdit', 'NALT_LOCAL': 'TextEdit', 'CEN_EDU_L': 'TextEdit', 'CODCPSIG': 'TextEdit', });
lyr_DISTRITOS_HUAURA_3.set('fieldImages', {'fid': '', 'OBJECTID': 'Range', 'IDDIST': 'TextEdit', 'IDDPTO': 'TextEdit', 'IDPROV': 'TextEdit', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'TextEdit', 'DCTO': 'TextEdit', 'LEY': 'TextEdit', 'FECHA': 'TextEdit', 'NOM_CAP': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LE_1': 'TextEdit', 'SHAPE_AR_1': 'TextEdit', 'AREA_MINAM': 'TextEdit', 'VIDEOS': 'TextEdit', 'FOTOS': 'ExternalResource', });
lyr_Distrito_DEM_5.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'IDDIST': 'TextEdit', 'IDDPTO': 'TextEdit', 'IDPROV': 'TextEdit', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'TextEdit', 'DCTO': 'TextEdit', 'LEY': 'TextEdit', 'FECHA': 'TextEdit', 'NOM_CAP': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LE_1': 'TextEdit', 'SHAPE_AR_1': 'TextEdit', 'AREA_MINAM': 'TextEdit', });
lyr_DEPARTAMENTO_0.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'header label - always visible', 'COUNT': 'header label - always visible', 'FIRST_IDDP': 'header label - always visible', 'HECTARES': 'no label', 'VIDEOS': 'no label', 'WIKIPEDIA': 'no label', 'IMAGENES': 'header label - always visible', });
lyr_PROVINCIA_1.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', });
lyr_IE_HUAURA_2.set('fieldLabels', {'fid': 'no label', 'CODLOCAL': 'header label - always visible', 'NOMCPSIG': 'inline label - always visible', 'FUENTE_LOC': 'inline label - always visible', 'FTE_LOCD': 'inline label - always visible', 'X_LONGITUD': 'inline label - always visible', 'Y_LATITUD': 'no label', 'CORD_YX': 'no label', 'NALT_LOCAL': 'no label', 'CEN_EDU_L': 'no label', 'CODCPSIG': 'no label', });
lyr_DISTRITOS_HUAURA_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'inline label - visible with data', 'IDDIST': 'header label - always visible', 'IDDPTO': 'header label - always visible', 'IDPROV': 'header label - always visible', 'NOMBDIST': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'NOMBDEP': 'header label - always visible', 'DCTO': 'header label - always visible', 'LEY': 'header label - always visible', 'FECHA': 'header label - always visible', 'NOM_CAP': 'header label - always visible', 'SHAPE_LENG': 'header label - always visible', 'SHAPE_AREA': 'header label - always visible', 'SHAPE_LE_1': 'header label - always visible', 'SHAPE_AR_1': 'header label - always visible', 'AREA_MINAM': 'header label - always visible', 'VIDEOS': 'header label - always visible', 'FOTOS': 'no label', });
lyr_Distrito_DEM_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'header label - always visible', 'IDDIST': 'header label - always visible', 'IDDPTO': 'header label - always visible', 'IDPROV': 'header label - always visible', 'NOMBDIST': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'NOMBDEP': 'header label - always visible', 'DCTO': 'header label - always visible', 'LEY': 'header label - always visible', 'FECHA': 'header label - always visible', 'NOM_CAP': 'header label - always visible', 'SHAPE_LENG': 'inline label - always visible', 'SHAPE_AREA': 'inline label - always visible', 'SHAPE_LE_1': 'inline label - always visible', 'SHAPE_AR_1': 'header label - always visible', 'AREA_MINAM': 'header label - always visible', });
lyr_Distrito_DEM_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
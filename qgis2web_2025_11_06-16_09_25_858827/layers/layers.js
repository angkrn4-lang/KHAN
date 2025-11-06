var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_smoke1_1 = new ol.format.GeoJSON();
var features_smoke1_1 = format_smoke1_1.readFeatures(json_smoke1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_smoke1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_smoke1_1.addFeatures(features_smoke1_1);
var lyr_smoke1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_smoke1_1, 
                style: style_smoke1_1,
                popuplayertitle: 'smoke (1)',
                interactive: true,
                title: '<img src="styles/legend/smoke1_1.png" /> smoke (1)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_smoke1_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_smoke1_1];
lyr_smoke1_1.set('fieldAliases', {'location': 'location', 'Tam_th': 'Tam_th', 'Amp_th': 'Amp_th', 'Prov_th': 'Prov_th', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'X UTM': 'X UTM', 'Y UTM': 'Y UTM', });
lyr_smoke1_1.set('fieldImages', {'location': '', 'Tam_th': '', 'Amp_th': '', 'Prov_th': '', 'Latitude': '', 'Longitude': '', 'X UTM': '', 'Y UTM': '', });
lyr_smoke1_1.set('fieldLabels', {'location': 'no label', 'Tam_th': 'no label', 'Amp_th': 'no label', 'Prov_th': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'X UTM': 'no label', 'Y UTM': 'no label', });
lyr_smoke1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
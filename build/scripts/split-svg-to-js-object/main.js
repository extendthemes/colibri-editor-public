const express = require('express')
const app = express();
var fs = require('fs');
var pako = require('pako');
var btoa = require('btoa');
var path = require('path');
const {lstatSync, readdirSync} = require('fs')
const {join} = require('path')
var _ = require("lodash")

var mkdirp = require('mkdirp');

var otherIconsPath = path.join(__dirname, '../socicon-to-js-object/build/object.js');
var otherIcons = JSON.parse(fs.readFileSync(otherIconsPath).toString())

const isDirectory = source => lstatSync(source).isDirectory()
const getDirectories = source =>
    readdirSync(source).map(name => join(source, name)).filter(isDirectory)

const compress = data => {
    let _data = JSON.stringify(data);
    let compressed = pako.gzip(encodeURIComponent(_data), { to: 'string' });
    return btoa(compressed);
};


function splitAllSvg(useOnlyThisFolders = [], fileName = "svg-icons", otherIcons = {}) {
    var folderPaths = getDirectories(path.join(__dirname, 'src/libs/welovesvg/libs'));
    var folderNames = folderPaths.map(path => {
        let splitPath = path.split(/[\\/]/);
        return splitPath[splitPath.length - 1];
    });

    let newFolderPaths = [];
    let newFolderNames = [];
    if(useOnlyThisFolders.length > 0 ) {
        useOnlyThisFolders.forEach(function (element) {
            let index = folderNames.indexOf(element);
            newFolderNames.push(folderNames[index]);
            newFolderPaths.push(folderPaths[index]);
        });
        folderNames = newFolderNames;
        folderPaths = newFolderPaths;
    }



    var outputFileName = `${fileName}.js`;

    fs.unlink(path.join(__dirname, 'build/' + outputFileName));

    let nrOfSvg = 0;

    let collector = {};
    folderNames.forEach((folderName, index) => {
        nrOfSvg += splitSvg(folderNames[index], folderPaths[index], collector);
    });

    collector = _.merge(collector, otherIcons)

    let template = `colibriLoadAsset('svgIcons', '${compress((collector))}');`;

    fs.appendFileSync(path.join(__dirname, 'build/' + outputFileName), template);

    console.log('NR OF SVG: ' + nrOfSvg);

    console.log('Script finished with success');
}

function splitSvg(svgFileName, svgFolderPath, collector = []) {
    var markup = fs.readFileSync(path.join(svgFolderPath, svgFileName + '.svg')).toString();
    var lines = markup.split(/<\/symbol>/g);

    lines[0] = removeExtraInfoFromFirstSvg(lines[0]);
    let linesLastElementIndex = lines.length -1;
    lines[linesLastElementIndex] = removeExtraInfoFromLastSvg( lines[linesLastElementIndex]);

    var symbols = {};
    var currentSymbol = null;

    let nrOfSvg = 0;

    lines.forEach(function (line) {
        if (line.indexOf('symbol') !== -1) {
            line += '</symbol>';
        }

        var open = line.match(/symbol.*?id="(.*?)"/);
        var close = line.match(/<\/symbol>/);
        if (currentSymbol) {
            symbols[currentSymbol].push(line);
        }
        if (open) {
            currentSymbol = open[1];
            symbols[currentSymbol] = [line];
        }
        if (close) {
            nrOfSvg++;
            if (currentSymbol === null) {
                console.log('!!!!!!Current symbol is null')
            }
            symbols[currentSymbol] = symbols[currentSymbol].join('').replace('<symbol', '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"').replace('</symbol', '</svg');
            symbols[currentSymbol] =  symbols[currentSymbol].replace(/'/g,'\\');



            collector[svgFileName + '/' + currentSymbol] = symbols[currentSymbol];

            currentSymbol = null;
        }
    });

    return nrOfSvg;
}

function removeExtraInfoFromFirstSvg( svg) {
    let splitKey = '<defs>';
    let newSvg = svg.substr(svg.indexOf(splitKey) + splitKey.length);

    return newSvg
}
function removeExtraInfoFromLastSvg( svg) {
    let splitKey = '</defs>';

    let newSvg = svg;
    if(svg.indexOf(splitKey) !== -1) {
        newSvg = svg.substr(0 ,svg.indexOf(splitKey));
    }


    return newSvg
}

function createFolder(folderName) {
    mkdirp(path.join(__dirname, 'build/svg/' + folderName), function (err) {
        if (err) console.log(err)

    });
}

var proIconsFolders = ['font-awesome', 'ionicons', 'icons8-line-awesome', 'foundation-icons',
  'material-icons', 'simple-line-icons', 'typicons']
var freeIconsFolders = ["font-awesome", "icons8-line-awesome"];

if (!process.argv.includes('--free')) {
  splitAllSvg(proIconsFolders, 'svg-icons', otherIcons);
}

var otherIconsFree = _.pickBy(otherIcons, (value, key) => {return key.match(/socicon/)});

splitAllSvg(freeIconsFolders, 'svg-icons-free', otherIconsFree);

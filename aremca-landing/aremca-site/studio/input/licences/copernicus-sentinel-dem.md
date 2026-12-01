# Copernicus Sentinel-2 and Copernicus DEM GLO-30 (About, Forgotten Archives)

Used for the satellite layer of the About sequence at Sayak (`assets/sayak/satellite-*.webp`): Sentinel-2 true colour,
with a hillshade of the Copernicus DEM multiplied in at 15%. Built by `python3 tools/make-sayak.py` (grid, scene and
ticks recorded in `studio/input/geo/sayak-footprint.json`).

## Sources

- Sentinel-2 L2A scene `S2A_MSIL2A_20260829T055251_N0512_R048_T43TFN_20260829T105216` (Sentinel-2A, 29 August 2026,
  05:56 UTC, MGRS tile 43TFN, 0% cloud, processing baseline 05.12), bands B04, B03, B02 at 10 m. Found through Element 84
  Earth Search (`https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2A_43TFN_20260829_0_L2A`),
  read by range requests from the public COGs at `sentinel-cogs.s3.us-west-2.amazonaws.com`. The COGs' values are
  already harmonised (no -0.1 offset): checked against the scene's own TCI.
- Copernicus DEM GLO-30, tiles `Copernicus_DSM_COG_10_N47_00_E076_00_DEM` and `..._E077_00_DEM`, public COGs at
  `copernicus-dem-30m.s3.amazonaws.com`, resampled (cubic) to the 10 m grid. Hillshade lit from the scene's sun
  (azimuth 158°, elevation 50°), true slope.
- Footprint: WGS 84 / UTM 43N, 2400 x 1600 pixels of 10 m (24 x 16 km), centred on 47.17 N 76.93 E, the Sayak licence's
  approximate position (`studio/input/geo/licence-markers.json`; not a surveyed boundary).

## Terms, as read on 2026-11-03

Copernicus WorldDEM-30 licence (`License-COPDEM-30.pdf`, from
https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf; the
AWS registry's readme points to the same licence). Article 3: the rights are worldwide and without limitation in time.
Article 4 grants reproduction, distribution, communication to the general public, and adaptation, modification and
combination with other data. Article 5: free of charge. Article 6:

> (b) Where the Copernicus WorldDEM-30 data have been adapted or modified, the User shall provide the following notice:
> "produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided
> under COPERNICUS by the European Union and ESA; all rights reserved".
>
> (c) ... "The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability
> for any use of the Copernicus WorldDEM-30".
>
> (d) User shall make sure not to convey the impression to the General Public that the user's activities are officially
> endorsed by the Provider, the Licensor or any other legal entities in charge of the Copernicus programme ...

Copernicus Sentinel data: free, full and open access under EU law (Regulation (EU) No 377/2014 and Delegated
Regulation (EU) No 1159/2013); the Legal notice on the use of Copernicus Sentinel Data and Service Information asks for
"Copernicus Sentinel data [Year]", or, where the data have been modified, "Contains modified Copernicus Sentinel data
[Year]" (https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice).

## On the page

`index.html` `p.fa-credit`, under the stage, in every tier: "Satellite: contains modified Copernicus Sentinel data 2026
(Sentinel-2 L2A, 29 August 2026). Relief: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus
Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. The
organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of
the Copernicus WorldDEM-30." No ESA, Copernicus or Airbus logos are used.

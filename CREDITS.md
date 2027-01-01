# Timedivers · Asset and source credits

The district, the six cases and the game code are an independent prototype. The reference series is *Link Click* (时光代理人). There is no affiliation or endorsement.

## Player

[Anime Character / Chen XiaoShi](https://sketchfab.com/3d-models/anime-character-chen-xiaoshi-5b304e78039144f0b1c11555faf635be) by [Qiu_Ryzu](https://sketchfab.com/Qiu_Ryzu) is supplied in `references/anime_character__chen_xiaoshi.glb` under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The original file is unchanged. This prototype applies a runtime skeleton, vertex weights, new materials, a procedural walking and running cycle, and a dynamic shadow. The model license covers the author's contribution. Clear underlying series rights for a public release.

## In-world photographs

- The projection at Tide Cinema displays [the 2015 Shapowei harbor photograph](https://commons.wikimedia.org/wiki/File:2015%E5%B9%B4%E7%9A%84%E6%B2%99%E5%9D%A1%E5%B0%BE%E9%81%BF%E9%A3%8E%E5%9D%9E.jpg) credited on Wikimedia Commons to [PxHere](https://pxhere.com/zh/photo/875404) under [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en). The game shows the photograph on a wide screen with simulated projection color.
- The following supplied images appear on frames and displays. They remain with their respective owners. This workspace does not establish permission to distribute the series imagery.

- [S021 · Time Photo Studio Interior 3](references/02_time_photo_studio/Time_Photo_Studio_Interior_3.png)
- [S029 · EP2 Reunion at the New Xialin Noodle House](references/03_neighborhood_hub/EP2_Reunion_at_the_New_Xialin_Noodle_House.png)
- [S034 · EP3 Cheng Xiaoshis First Shot](references/03_neighborhood_hub/EP3_Cheng_Xiaoshis_First_Shot.png)
- [S059 · EP25 At the Bridge](references/04_episodic_crime_locations/EP25_At_the_Bridge.png)
- [S064 · EP30 Lu Guang returns to the train station](references/04_episodic_crime_locations/EP30_Lu_Guang_returns_to_the_train_station.png)
- [S075 · EP41 Old train station](references/04_episodic_crime_locations/EP41_Old_train_station.png)
- [S079 · Cheng Xiaoshi S2 Character Poster](references/05_characters/Cheng_Xiaoshi_S2_Character_Poster.png)
- [S084 · Qiao Ling S2 Character Poster](references/05_characters/Qiao_Ling_S2_Character_Poster.png)
- [S097 · Lu Guang Profile S2](references/05_characters/lu_guang/Lu_Guang_Profile_S2.png)
- [S131 · EP3 Chen Xiaos Photo](references/06_props_and_mechanics/EP3_Chen_Xiaos_Photo.png)

## Field guide and captures

The district, case photographs and group portrait in the guide are captures from this build. The group portrait includes the supplied character model credited above. Qiao Ling and Lu Guang are modeled in code using local turnarounds S102 and S094. The individual source notes for the optional reference archive stay with those files in `references/`. The atlas separates local material, production studies, field photography, early concepts and game captures.

The Chinese location labels in the field guide use a subset of [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc), copyright 2014–2021 Adobe, under the [SIL Open Font License 1.1](vendor/OFL-NotoSansSC.txt). The source TTF is processed with `tools/guide-type.py`.

## Dependencies and research

- Raised storefront letters use [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc), © 2014–2021 Adobe, under the [SIL Open Font License 1.1](vendor/OFL-NotoSansSC.txt). The script in `tools/signage.py` extracts outlines for the lettering and the game builds their bevels and sides.
- [Three.js](https://github.com/mrdoob/three.js/releases/tag/r188) r188 and official add-ons are used under the [MIT license](vendor/THREE-LICENSE). This includes GLTFLoader, its utility imports, Water and RoundedBoxGeometry. The water and surface materials receive local shader changes at runtime.
- [meshoptimizer / gltfpack](https://github.com/zeux/meshoptimizer) was used offline to package the scene props. The resource archive contains the source models, final GLBs and processing settings.
- The [source index](references/INDEX.json) records the local plates, creators, terms and original source pages. The street survey contains [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) data licensed under the ODbL. Egret Ward's navigable street graph was drawn independently.

## Audio

The English dialogue is original to these six cases. The local build uses synthesized performances for the three leads created with [Sarvam voice cloning](https://docs.sarvam.ai/api/api-guides-tutorials/voice-cloning/overview) from the supplied, authorized voice samples. These are synthetic readings. The cast did not record the new script. The local dialogue, source samples and other private studies stay outside the code repository and its license. The game has no music track.

The stereo district, courtyard, weather, pier, camera, cloth and time-transition effects use original Sound renders, edited for this game. Other effects use Web Audio synthesis. Tools in `tools/` handle looping, timing, filtering and mixing.

### Recorded footsteps and hand contact

`assets/audio/footwork.wav` combines excerpts from these Freesound recordings. The edits include cutting, layering, equalization, speed changes, time offsets and gain adjustment. The [source register](assets/audio/credits.json) and [mixing script](tools/foley.py) describe the edits.

- [Footsteps - sneakers on concrete (walking)](https://freesound.org/people/AlexMurphy53/sounds/580433/) by AlexMurphy53 under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Footsteps, Puddles, D.wav](https://freesound.org/people/InspectorJ/sounds/329606/) by InspectorJ (www.jshaw.co.uk) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The following recordings are dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

- [Asphalt sneakers steps](https://freesound.org/people/Vladislav_Sazonov/sounds/851919/) by Vladislav_Sazonov
- [walking indoors on concrete floor 1](https://freesound.org/people/FOSSarts/sounds/740419/) by FOSSarts
- [Footsteps on wood floor](https://freesound.org/people/IENBA/sounds/485421/) by IENBA
- [Footsteps - Trainers on Stairs, Thin Carpet, Foley](https://freesound.org/people/jamesdrake89/sounds/664157/) by jamesdrake89
- [stepping on grass 1](https://freesound.org/people/FOSSarts/sounds/740144/) by FOSSarts
- [Dry Grass Steps](https://freesound.org/people/qubodup/sounds/442826/) by qubodup
- [Footsteps On Metal](https://freesound.org/people/IENBA/sounds/834029/) by IENBA
- [Footsteps on Metal](https://freesound.org/people/IENBA/sounds/698697/) by IENBA
- [Hand Clap / High Five / Realistic Slap Sound Effect](https://freesound.org/people/olehenriksen/sounds/771247/) by olehenriksen
- [highfive.wav](https://freesound.org/people/Citlaly/sounds/412065/) by Citlaly

## Poly Haven library

The source assets below are distributed by [Poly Haven under CC0](https://polyhaven.com/license). The [source inventory](assets/PROVENANCE.json) lists individual source URLs, credited roles and exact files. The [model catalog](assets/runtime/catalog.json) reports the original and optimized triangle counts. The sky JPEGs were resized for the browser. This list includes look development resources that may be unused at runtime.

- [Asphalt 01](https://polyhaven.com/a/asphalt_01) by Dario Barresi, Charlotte Baglioni
- [Asphalt 02](https://polyhaven.com/a/asphalt_02) by Rob Tuytel
- [Blue Floor Tiles 01](https://polyhaven.com/a/blue_floor_tiles_01) by Rob Tuytel
- [Brick Pavement 03](https://polyhaven.com/a/brick_pavement_03) by Charlotte Baglioni
- [Brick Wall 10](https://polyhaven.com/a/brick_wall_10) by Dimitrios Savva
- [Brown Floor Tilles](https://polyhaven.com/a/brown_floor_tiles) by Rob Tuytel
- [Brown Leather](https://polyhaven.com/a/brown_leather) by Rob Tuytel
- [Brushed Concrete 03](https://polyhaven.com/a/brushed_concrete_03) by Amal Kumar
- [Ceramic Roof 01](https://polyhaven.com/a/ceramic_roof_01) by Rob Tuytel
- [Checkered Pavement Tiles](https://polyhaven.com/a/checkered_pavement_tiles) by Amal Kumar
- [Clay Roof Tiles](https://polyhaven.com/a/clay_roof_tiles) by Amal Kumar
- [Concrete Floor Painted](https://polyhaven.com/a/concrete_floor_painted) by Rob Tuytel
- [Concrete Floor Worn 001](https://polyhaven.com/a/concrete_floor_worn_001) by Dimitrios Savva, Rico Cilliers
- [Concrete Pavement 02](https://polyhaven.com/a/concrete_pavement_02) by Charlotte Baglioni
- [Concrete Pavement 03](https://polyhaven.com/a/concrete_pavement_03) by Charlotte Baglioni
- [Concrete Pavers 02](https://polyhaven.com/a/concrete_pavers_02) by Amal Kumar
- [Concrete Tiles 02](https://polyhaven.com/a/concrete_tiles_02) by Charlotte Baglioni
- [Corrugated Iron 02](https://polyhaven.com/a/corrugated_iron_02) by Jenelle van Heerden, Sergej Majboroda
- [Denim Fabric 05](https://polyhaven.com/a/denim_fabric_05) by colormass, Rico Cilliers
- [Distressed Painted Planks](https://polyhaven.com/a/distressed_painted_planks) by Rob Tuytel
- [Floor Tiles 04](https://polyhaven.com/a/floor_tiles_04) by Rob Tuytel
- [Grass Path 3](https://polyhaven.com/a/grass_path_3) by Rob Tuytel
- [Green Rough Planks](https://polyhaven.com/a/green_rough_planks) by Rob Tuytel
- [Grey Plaster 02](https://polyhaven.com/a/grey_plaster_02) by Rob Tuytel
- [Japanese Camphor Bark](https://polyhaven.com/a/japanese_camphor_bark) by Charlotte Baglioni
- [Leafy Grass](https://polyhaven.com/a/leafy_grass) by Charlotte Baglioni
- [Leather White](https://polyhaven.com/a/leather_white) by Rob Tuytel
- [Painted Plaster Wall](https://polyhaven.com/a/painted_plaster_wall) by Amal Kumar
- [Plaster Brick 01](https://polyhaven.com/a/plaster_brick_01) by Rob Tuytel
- [Red Slate Roof Tiles 01](https://polyhaven.com/a/red_slate_roof_tiles_01) by Rob Tuytel
- [Rough Plaster 03](https://polyhaven.com/a/rough_plaster_03) by Rob Tuytel
- [Seaworn Stone Tiles](https://polyhaven.com/a/seaworn_stone_tiles) by Dimitrios Savva
- [Square Tiles 02](https://polyhaven.com/a/square_tiles_02) by Charlotte Baglioni
- [Terry Cloth](https://polyhaven.com/a/terry_cloth) by colormass, Rico Cilliers
- [White Plaster 02](https://polyhaven.com/a/white_plaster_02) by Rob Tuytel
- [Wood Table Worn](https://polyhaven.com/a/wood_table_worn) by Dimitrios Savva, Rico Cilliers
- [Worn Plaster Wall](https://polyhaven.com/a/worn_plaster_wall) by Dimitrios Savva
- [Arm Chair 01](https://polyhaven.com/a/ArmChair_01) by Kirill Sannikov
- [Camera 01](https://polyhaven.com/a/Camera_01) by Rajil Jose Macatangay
- [Cash Register 01](https://polyhaven.com/a/CashRegister_01) by Joe Seabuhr
- [Green Chair 01](https://polyhaven.com/a/GreenChair_01) by Kirill Sannikov
- [School Desk 01](https://polyhaven.com/a/SchoolDesk_01) by Ethan Place
- [Sofa 01](https://polyhaven.com/a/Sofa_01) by Kirill Sannikov
- [Bar Chair Round 01](https://polyhaven.com/a/bar_chair_round_01) by Dairon Sanchez
- [Binder Notebook](https://polyhaven.com/a/binder_notebook) by DaDrood
- [Cardboard Box 01](https://polyhaven.com/a/cardboard_box_01) by Rahul Chaudhary
- [Ceiling Fan](https://polyhaven.com/a/ceiling_fan) by Ulan Cabanilla
- [Chinese Cabinet](https://polyhaven.com/a/chinese_cabinet) by Kirill Sannikov
- [Chinese Console Table](https://polyhaven.com/a/chinese_console_table) by Kirill Sannikov
- [Chinese Sofa](https://polyhaven.com/a/chinese_sofa) by Kirill Sannikov
- [Chinese Stool](https://polyhaven.com/a/chinese_stool) by Kirill Sannikov
- [Classic Laptop](https://polyhaven.com/a/classic_laptop) by Arrangemonk
- [Clipboard](https://polyhaven.com/a/clipboard) by ProgrammerOnCoffee
- [Coast Rocks 03](https://polyhaven.com/a/coast_rocks_03) by Rob Tuytel, Rico Cilliers
- [Coffee Table Round 01](https://polyhaven.com/a/coffee_table_round_01) by Ulan Cabanilla
- [Concrete Road Barrier 02](https://polyhaven.com/a/concrete_road_barrier_02) by Amal Kumar
- [Covered Car](https://polyhaven.com/a/covered_car) by MP
- [Desk Lamp Arm 01](https://polyhaven.com/a/desk_lamp_arm_01) by Yann Kervran, Kuutti Siitonen
- [Exterior Aircon Unit](https://polyhaven.com/a/exterior_aircon_unit) by Monsta3D
- [Fern 02](https://polyhaven.com/a/fern_02) by Rob Tuytel, Rico Cilliers
- [Filmstrip Projector 8mm](https://polyhaven.com/a/filmstrip_projector_8mm) by PeterM
- [Fire Hydrant](https://polyhaven.com/a/fire_hydrant) by Gonçalo Felício
- [Grass Bermuda 01](https://polyhaven.com/a/grass_bermuda_01) by Rico Cilliers
- [Hanging Industrial Lamp](https://polyhaven.com/a/hanging_industrial_lamp) by Kuutti Siitonen
- [Industrial Caged Sconce](https://polyhaven.com/a/industrial_caged_sconce) by Ulan Cabanilla
- [Industrial Storage Cart](https://polyhaven.com/a/industrial_storage_cart) by Jule Bielitz
- [Korean Public Payphone 01](https://polyhaven.com/a/korean_public_payphone_01) by UM JOORIN
- [Metal Toolbox](https://polyhaven.com/a/metal_toolbox) by Mateusz Sadek
- [Metal Trash Can](https://polyhaven.com/a/metal_trash_can) by GurJas Studios
- [Modern Arm Chair 01](https://polyhaven.com/a/modern_arm_chair_01) by Vibrant Nordic
- [Modular Street Seating](https://polyhaven.com/a/modular_street_seating) by Stuart Attenborrow
- [Painted Wooden Bench](https://polyhaven.com/a/painted_wooden_bench) by Kirill Sannikov
- [Painted Wooden Cabinet 02](https://polyhaven.com/a/painted_wooden_cabinet_02) by Kirill Sannikov
- [Painted Wooden Stool](https://polyhaven.com/a/painted_wooden_stool) by Kirill Sannikov
- [Planter Box 02](https://polyhaven.com/a/planter_box_02) by James Ray Cock
- [Planter Pot Clay](https://polyhaven.com/a/planter_pot_clay) by Amal Kumar
- [Plastic Crate 02](https://polyhaven.com/a/plastic_crate_02) by Fabi_G
- [Plastic Monobloc Chair 01](https://polyhaven.com/a/plastic_monobloc_chair_01) by Kuutti Siitonen
- [Potted Plant 01](https://polyhaven.com/a/potted_plant_01) by Rico Cilliers
- [Potted Plant 02](https://polyhaven.com/a/potted_plant_02) by Rico Cilliers
- [Potted Plant 04](https://polyhaven.com/a/potted_plant_04) by James Ray Cock
- [Power Box 01](https://polyhaven.com/a/power_box_01) by Rico Cilliers, Yann Kervran
- [Security Camera 02](https://polyhaven.com/a/security_camera_02) by Garrison Gager, Yann Kervran
- [Shrub 02](https://polyhaven.com/a/shrub_02) by Rico Cilliers
- [Sofa 02](https://polyhaven.com/a/sofa_02) by Kirill Sannikov
- [Standing Chalkboard 01](https://polyhaven.com/a/standing_chalkboard_01) by ParzivalCG
- [Standing Picture Frame 01](https://polyhaven.com/a/standing_picture_frame_01) by James Ray Cock
- [Street Lamp 02](https://polyhaven.com/a/street_lamp_02) by Josh Dean
- [Utility Box 01](https://polyhaven.com/a/utility_box_01) by James Ray Cock
- [Utility Box 02](https://polyhaven.com/a/utility_box_02) by James Ray Cock
- [Vintage Suitcase](https://polyhaven.com/a/vintage_suitcase) by Maximilian Schuster
- [Vintage Telephone Wall Clock](https://polyhaven.com/a/vintage_telephone_wall_clock) by Adrian C
- [Vintage Video Camera](https://polyhaven.com/a/vintage_video_camera) by James Ray Cock, Jenelle van Heerden
- [Wicker Basket 02](https://polyhaven.com/a/wicker_basket_02) by Kuutti Siitonen
- [Wooden Bookshelf Worn](https://polyhaven.com/a/wooden_bookshelf_worn) by Ulan Cabanilla
- [Wooden Crate 01](https://polyhaven.com/a/wooden_crate_01) by James Ray Cock
- [Kloofendal 38d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_38d_partly_cloudy_puresky) by Greg Zaal, Jarod Guest
- [Qwantani Dusk 2 (Pure Sky)](https://polyhaven.com/a/qwantani_dusk_2_puresky) by Greg Zaal, Jarod Guest
- [Qwantani Late Afternoon (Pure Sky)](https://polyhaven.com/a/qwantani_late_afternoon_puresky) by Greg Zaal, Jarod Guest
- [Oak Veneer 01](https://polyhaven.com/a/oak_veneer_01) by Jenelle van Heerden
- [Laminate Floor 02](https://polyhaven.com/a/laminate_floor_02) by Dario Barresi, Charlotte Baglioni
- [Industrial Sunset 02 (Pure Sky)](https://polyhaven.com/a/industrial_sunset_02_puresky) by Jarod Guest, Sergej Majboroda
- [Kloofendal Overcast (Pure Sky)](https://polyhaven.com/a/kloofendal_overcast_puresky) by Greg Zaal
- [Qwantani Moon Noon (Pure Sky)](https://polyhaven.com/a/qwantani_moon_noon_puresky) by Greg Zaal, Jarod Guest
- [Sunflowers (Pure Sky)](https://polyhaven.com/a/sunflowers_puresky) by Jarod Guest, Sergej Majboroda
- [Table Mountain 1 (Pure Sky)](https://polyhaven.com/a/table_mountain_1_puresky) by Greg Zaal, Jarod Guest
- [Wasteland Clouds (Pure Sky)](https://polyhaven.com/a/wasteland_clouds_puresky) by Jarod Guest, Sergej Majboroda
- [Rusty Painted Metal](https://polyhaven.com/a/rusty_painted_metal) by Amal Kumar
- [Metal Plate 02](https://polyhaven.com/a/metal_plate_02) by Rob Tuytel
- [Green Metal Rust](https://polyhaven.com/a/green_metal_rust) by Rob Tuytel
- [Metal Grate Rusty](https://polyhaven.com/a/metal_grate_rusty) by Rob Tuytel, Dimitrios Savva

var APP_DATA = {
  "scenes": [
    {
      "id": "0-panorama_outdoor",
      "name": "panorama_outdoor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.1892398858275488,
          "pitch": 0.16453033478964407,
          "rotation": 0,
          "target": "1-panorama_int"
        },
        {
          "yaw": 0.930945195993143,
          "pitch": 0.03900943689557934,
          "rotation": 0.7853981633974483,
          "target": "3-garden"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.7617938607090693,
          "pitch": -0.31194413724779757,
          "title": "경기광주 갤러리",
          "text": "대지면적 :&nbsp; ~~~<div>용적률 : ~~~</div><div>건폐율 : ~~~</div>"
        }
      ]
    },
    {
      "id": "1-panorama_int",
      "name": "panorama_int",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "2-panorama_int2",
      "name": "panorama_int2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "3-garden",
      "name": "garden",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};

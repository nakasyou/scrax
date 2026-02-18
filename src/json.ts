/**
 * `project.json`
 */
export interface ProjectJSON {
  target: Target[]
}

export type ScratchValue = number

export type Variable = [
  name: string,
  initValue: string
]
export type Variables =  {
  [id: string]: Variable
}
export type Blocks = {
  [id: string]: Block
}
export interface Target {
  /**
   * Is target stage?
   */
  isStage: boolean
  /**
   * Target name
   */
  name: string
  /**
   * Target's Variables
   */
  variables: Variables
  /**
   * Target's Lists
   */
  lists: unknown

  broadcasts: unknown
  'blocks': {
    ';dGHjY,]YWyg,S/|)4c~': {
      'opcode': 'event_whenflagclicked'
      'next': 'Lt6aOD3I-urah3=q}Vj%'
      'parent': null
      'inputs': {}
      'fields': {}
      'shadow': false
      'topLevel': true
      'x': 93
      'y': 156
    }
    'Lt6aOD3I-urah3=q}Vj%': {
      'opcode': 'data_setvariableto'
      'next': null
      'parent': ';dGHjY,]YWyg,S/|)4c~'
      'inputs': {
        'VALUE': [
          1,
          [
            10,
            '0',
          ],
        ]
      }
      'fields': {
        'VARIABLE': [
          '変数',
          '`jEk@4|i[#Fk?(8x)AV.-my variable',
        ]
      }
      'shadow': false
      'topLevel': false
    }
  }
  'comments': {}
  'currentCostume': 0
  'costumes': [
    {
      'name': '背景1'
      'dataFormat': 'svg'
      'assetId': 'cd21514d0531fdffb22204e0ec5ed84a'
      'md5ext': 'cd21514d0531fdffb22204e0ec5ed84a.svg'
      'rotationCenterX': 240
      'rotationCenterY': 180
    },
  ]
  'sounds': [
    {
      'name': 'ポップ'
      'assetId': '83a9787d4cb6f3b7632b4ddfebf74367'
      'dataFormat': 'wav'
      'format': ''
      'rate': 44100
      'sampleCount': 1032
      'md5ext': '83a9787d4cb6f3b7632b4ddfebf74367.wav'
    },
  ]
  'volume': 100
  'layerOrder': 0
  'tempo': 60
  'videoTransparency': 50
  'videoState': 'on'
  'textToSpeechLanguage': null
}

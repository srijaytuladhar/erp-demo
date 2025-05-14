export class StageProgressUtil {
  public static showStageDiv(index, progressMap): boolean {
    // 0C 1R 2V 3A
    let map = progressMap[index];
    let current = progressMap.find((p) => p.current);
    let currentIndex = progressMap.indexOf(current);
    if (currentIndex >= index) {
      return true;
    }
    return false;
  }


  public static progessUpdate(stage, status, progressMap) {
    let isRejected = false;
    if (status === 'REJECTED') {
      isRejected = true;
    }
    if (stage === 'SUBMIT') {
      progressMap[0].stage = stage;
      progressMap[0].current = true;
    } else if (stage === 'REVIEW') {
      progressMap[1].stage = stage;
      progressMap[1].current = true;
    } else if (stage === 'CHECK') {
      progressMap[2].stage = stage;
      progressMap[2].current = true;
    } else if (stage === 'APPROVE') {
      progressMap[3].stage = stage;
      progressMap[3].current = true;
    }
    console.log(this.progressMap);
  }

  public static progressMap: ProgressStep[]= [
    { stage: '', current: false, rejected: false},
    { stage: '', current: false, rejected: false},
    { stage: '', current: false, rejected: false},
    { stage: '', current: false, rejected: false}
  ];
  
}


export interface ProgressStep {
  stage: string;
  current: boolean;
  rejected: boolean;
}


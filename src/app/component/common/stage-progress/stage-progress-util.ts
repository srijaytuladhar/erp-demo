export class StageProgressUtil {
  public static showStageDiv(index, progressMap): boolean {
    // 0C 1R 2V 3A
    let current = progressMap.find((p) => p.current);
    let currentIndex = progressMap.indexOf(current);
    if (currentIndex >= index) {
      return true;
    }
    return false;
  }


  public static progessUpdate(stage, status, progressMap): ProgressStep[] {
    let isRejected = false;
    if (status === 'REJECTED') {
      isRejected = true;
    }
    if (stage === 'SUBMIT') {
    progressMap = this.emptyList.map(step => ({ ...step }));
      progressMap[0].stage = stage;
      progressMap[0].current = true;
      progressMap[0].rejected = isRejected;
    } else if (stage === 'REVIEW') {
    progressMap = this.emptyList.map(step => ({ ...step }));
      progressMap[1].stage = stage;
      progressMap[1].current = true;
      progressMap[1].rejected = isRejected;
    } else if (stage === 'CHECK') {
    progressMap = this.emptyList.map(step => ({ ...step }));
      progressMap[2].stage = stage;
      progressMap[2].current = true;
      progressMap[2].rejected = isRejected;
    } else if (stage === 'APPROVE') {
    progressMap = this.emptyList.map(step => ({ ...step }));
      progressMap[3].stage = stage;
      progressMap[3].current = true;
      progressMap[3].rejected = isRejected;
    }
    return progressMap;

  }

  public static progressMap: ProgressStep[]= [
    { stage: '', current: false, rejected: false},
    { stage: '', current: false, rejected: false},
    { stage: '', current: false, rejected: false},
    { stage: '', current: false, rejected: false}
  ];

  public static emptyList: ProgressStep[]= [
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


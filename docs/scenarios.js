// Fictional teaching examples. All amounts, deadlines and policies below are invented.
// Each run receives one option index per field. No provider data enters a scenario.
'use strict';
const scenarios = {
  1: {
    fields: [
      ['proposal', 'Proposed room rate', ['$190', '$220', '$250']],
      ['ceiling', 'Manager’s automatic pricing limit', ['$200', '$220', '$240']],
      ['approval', 'When must a manager approve the rate?', ['Only above the limit', 'Before every change']]
    ],
    initial: [1,1,0], flip: 2,
    run([p,c,manual]) {
      const rate = [190,220,250][p], limit = [200,220,240][c];
      const live = !manual && rate <= limit;
      const why = manual ? 'Every update needs a signature.' :
        (rate > limit ? 'The proposal exceeds the $'+limit+' limit.' :
        (rate === limit ? 'The rule includes the limit itself.' : 'The proposal falls below the limit.'));
      return {
        headline: live ? '$'+rate+' goes live.' : 'The room stays at $180.',
        detail: why + (live ? ' The manager approved the rule. The software selected and posted this particular rate.' :
          ' The software can propose the new rate. Until the manager signs, guests still see the old one.'),
        steps: [['Previous rate','$180'],['Proposed change','+$'+(rate-180)],['Publication',live?'Automatic':'Awaiting approval']]
      };
    }
  },
  2: {
    fields: [
      ['interviews','Interview places',['Three','Four','Five']],
      ['cut','What happens below the cutoff?', ['Reject automatically','Send to a recruiter','Leave on the ranked list']],
      ['close','If sent for review, when does hiring close?', ['Before the recruiter reads the file','After the recruiter reads the file']]
    ],
    initial: [0,0,1], flip: 1,
    run([slots,cut,close]) {
      const included = slots >= 1;
      const route = included ? 0 : cut === 0 ? 1 : cut === 1 && close ? 2 : 3;
      return {
        headline: ['You have an interview.','The rule rejects you.','A recruiter turns you down.','The job closes without a decision on your file.'][route],
        detail: [
          'Fourth place falls inside the interview list. The employer’s quota makes this ranking enough to advance.',
          'The employer linked the ranking to a rejection rule. The system sends a refusal before a recruiter reads your file.',
          'The ranking sends your file to a recruiter. In this exercise, the recruiter reads it, keeps the shortlist and records a refusal.',
          cut === 1 ? 'Your file reached the review queue, but hiring ended first. Nobody recorded a refusal.' :
            'The employer only opens files on the shortlist. A ranking alone can end your chances even when nobody sends a rejection.'
        ][route],
        steps: [['Your position','4 of 6'],['Interview cutoff','Top '+(slots+3)],['Your file',['Advanced','Auto-rejected','Reviewed','Unread'][route]]]
      };
    }
  },
  3: {
    fields: [
      ['rerun','Screening service after the correction',['Send the corrected report only','Recalculate and send a new recommendation']],
      ['reopen','Property manager’s response',['Leave the refusal in place','Reopen and use the latest recommendation','Read the corrected report directly']],
      ['unit','When the manager receives the report',['Apartment still available','Lease signed by another applicant']]
    ],
    initial: [0,1,0], flip: 0,
    run([rerun,reopen,gone]) {
      const cleared = reopen === 2 || (reopen === 1 && rerun);
      return {
        headline: !cleared ? 'The refusal stands.' : gone ? 'You qualify. The apartment is gone.' : 'You get a lease offer.',
        detail: (!reopen ? 'The manager never reopens the application.' :
          reopen === 2 ? 'The manager reads the new report and accepts your application directly.' :
          rerun ? 'The new recommendation clears you and the manager acts on it.' :
            'The manager reopens the application but relies on the old recommendation. It still reflects the error.') +
          (gone ? ' Another applicant has already signed the lease.' : !cleared ? ' The apartment is still available.' : ' There is still time to offer you this unit.'),
        steps: [['Report','Error removed'],['Recommendation',rerun?'Eligible':'Still adverse'],['Manager',!reopen?'No new review':cleared?'Accepted':'Refusal upheld']]
      };
    }
  },
  4: {
    fields: [
      ['note','Separately saved reminder',['Keep it','Erase it']],
      ['messages','May the assistant start a conversation?', ['Yes','No']],
      ['quiet','At the scheduled hour',['Messages allowed','Quiet hours, skip the message']]
    ],
    initial: [0,0,0], flip: 0,
    run([erased,off,quiet]) {
      const sent = !erased && !off && !quiet;
      return {
        headline: sent ? 'The reminder arrives.' : erased ? 'The reminder is gone.' : 'No message. The reminder remains.',
        detail: erased ? 'Deleting the saved reminder removes the last copy in this example. Permission to send messages cannot recreate it.' :
          off ? 'Turning off contact stops this message. The reminder is still available if you ask about it later.' :
          quiet ? 'Quiet hours suppress this delivery. The saved note and the permission to initiate contact both survive.' :
          'The assistant reads the separate reminder and has permission to send it. It needs no access to the deleted conversation.',
        steps: [['Chat history','Deleted'],['Separate reminder',erased?'Deleted':'On file'],['Scheduled message',sent?'Sent':'Skipped']]
      };
    }
  },
  5: {
    fields: [
      ['drafts','When can you show your drafts?', ['Before the grade is final','Only after the grade is final']],
      ['decision','Who decides the penalty?', ['Instructor reviews the evidence','School applies an automatic zero']],
      ['record','What happens to a disputed flag?', ['Keep it on file','Remove it if the instructor clears you']]
    ],
    initial: [0,0,0], flip: 2,
    run([late,auto,remove]) {
      const cleared = !auto && !late;
      const withdrawn = cleared && remove;
      return {
        headline: cleared ? (withdrawn ? 'The grade and the record are clear.' : 'You keep the grade. The flag stays.') :
          auto ? 'The flag sets your grade.' : 'The drafts arrive too late.',
        detail: auto ? 'The school’s rule assigns zero without a hearing. Even timely drafts cannot change that rule.' :
          late ? 'The instructor sees only the flag before grades close and assigns zero. The school offers no later review in this exercise.' :
          'The instructor accepts your drafts as evidence of authorship.' + (withdrawn ?
            ' The school also withdraws the flag.' : ' A future reviewer can still see the original flag.'),
        steps: [['Drafts heard in time',cleared?'Yes':'No'],['Grade',cleared?'Original grade':'Zero'],['Writing flag',withdrawn?'Withdrawn':'Retained']]
      };
    }
  },
  6: {
    fields: [
      ['authority','May the rule deny payment immediately?', ['No, a reviewer must decide','Yes, subject to review']],
      ['review','When does a reviewer open the claim?', ['Day 2','Day 5','No review']],
      ['records','When does the missing document arrive?', ['Day 1','Day 3','Day 6']]
    ],
    initial: [0,0,1], flip: 0,
    run([auto,r,d]) {
      const review = [2,5,null][r], doc = [1,3,6][d];
      const allows = review !== null && doc <= review;
      return {
        headline: allows ? (auto ? 'The reviewer reverses the denial.' : 'The reviewer approves the claim.') :
          auto ? 'The rule’s denial stands.' : review === null ? 'The claim is still pending.' : 'The reviewer denies the claim.',
        detail: (auto ? 'The plan allows the rule to deny payment on day zero.' : 'The rule can only flag a missing document.') + ' ' +
          (review === null ? 'No reviewer opens the file, even after the document arrives.' :
          allows ? 'The reviewer finds the document in time and approves payment.' :
            'The reviewer sees an incomplete file. The document arrives later and triggers no further review.'),
        steps: [['Day 0',auto?'Denied':'Flagged'],['Document','Day '+doc],['Human decision',review===null?'None':(allows?'Approved':'Denied')+' on day '+review]]
      };
    }
  },
  7: {
    fields: [
      ['flag','Who gets a priority alert?', ['D only','D and E','Nobody']],
      ['move','How does the desk use alerts?', ['Move flagged tickets to the front','Show alerts beside the list']],
      ['pace','Minutes per appointment',['Five','Ten','Fifteen']]
    ],
    initial: [0,0,1], flip: 1,
    run([flag,mode,pace]) {
      const order = ['A','B','C','D','E'];
      const priority = [['D'],['D','E'],[]][flag];
      const queue = mode ? order : priority.concat(order.filter(x=>!priority.includes(x)));
      const minutes = 5*(pace+1), spot = queue.indexOf('B'), extra = (spot-1)*minutes;
      return {
        headline: extra ? 'You wait '+extra+' more minutes.' : 'You keep second place.',
        detail: extra ? 'Your ticket never received a flag. Moving '+(flag===0?'D':'D and E')+' ahead of you increases your wait from '+minutes+' to '+(spot*minutes)+' minutes.' :
          flag===2 ? 'No tickets are flagged. The priority rule never changes the original order.' :
          'The desk sees the alert but keeps arrival order. An alert alone adds no time to your wait here.',
        steps: [['Original order',order.join('  ')],['Service order',queue.join('  ')],['Your wait',spot*minutes+' min']],
        queue
      };
    }
  },
  8: {
    fields: [
      ['delay','Time until fraud review clears you',['Five minutes','Fifteen minutes','Thirty minutes']],
      ['stock','Does the store reserve the last pair?', ['No, a second shopper arrives at minute 10','Yes, until review ends']],
      ['price','Does the store honor the $80 price?', ['Only until minute 20','Until review ends']]
    ],
    initial: [2,0,0], flip: 1,
    run([d,stock,price]) {
      const time = [5,15,30][d], held = stock || time < 10, cheap = price || time < 20;
      return {
        headline: !held ? 'Cleared to buy. Sold out.' : cheap ? 'You can still buy it for $80.' : 'You can buy it for $120.',
        detail: (!held ? 'Another shopper bought the last pair while you waited.' :
          stock ? 'The store held the last pair for you.' : 'You cleared review before the other shopper arrived.') + ' ' +
          (!held ? (cheap?'The $80 quote is still valid, but there is no stock.':'The discount has expired as well.') :
            cheap ? 'The original price still applies at checkout.' : 'The sale ended at minute 20. Review cost you the $40 discount.'),
        steps: [['Review cleared','Minute '+time],['Last pair',held?'Available':'Sold'],['Original quote',cheap?'Valid':'Expired']]
      };
    }
  }
};
if (typeof module !== 'undefined') module.exports = scenarios;

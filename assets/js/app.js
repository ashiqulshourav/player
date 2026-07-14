jQuery(document).ready(function(){
    //Header Btns
    jQuery('.header-btns a').click(function(e){
        // e.preventDefault();
        if(jQuery(this).hasClass('active')) return;

        jQuery(this).parent().find('a').removeClass('active');
        jQuery(this).addClass('active');
    });

    // Ranks buttns click to show data
    jQuery('.profile-rank-sort, .player-list-inner .sort').click(function(){
        if(!jQuery('body').hasClass('overlay')){
            jQuery('body').addClass('overlay');
            jQuery('.profile-ranks-dropdown').addClass('active');
            jQuery('.profile-ranks-dropdown').css('bottom', 0);
        }
    });

    // Profile Tabs btns
    jQuery('.pro-tabs-contents:not(:nth-child(2))').hide();
    jQuery('.pro-tabs a').click(function(e){
        e.preventDefault();
        if(jQuery(this).hasClass('active')) return;

        jQuery(this).parent().find('a').removeClass('active');
        jQuery(this).addClass('active');

        let id = jQuery(this).attr('href');
        jQuery(id).parent().children().hide();
        jQuery(id).fadeIn();
    })

    // remove item from body when not click to selected item
    jQuery(document).click(function(e){
        if(!jQuery(e.target).hasClass('batsman')){
            if(jQuery(e.target).closest('.profile-ranks-dropdown').length === 0){
                jQuery('body').removeClass('overlay');
                jQuery('.profile-ranks-dropdown').removeClass('active');
                jQuery('.profile-ranks-dropdown').css('bottom', "-100%");
            }
        }
    });

    // Country or player score swithcer button
    jQuery('.sb-tabs a').click(function(e){
        e.preventDefault();
        // get the parent class name for children
        let cName = jQuery(this).parent().attr('data-class');
        if(jQuery(this).hasClass('active')) return;

        jQuery(this).parent().find('a.active').removeClass('active');
        jQuery(this).addClass('active');
        
        if(cName == "ac-1"){
            jQuery(this).parent().attr('data-class', 'ac-2');
            jQuery('.tab-carousel').css('--data-position', '-50%');

        } else{
            jQuery(this).parent().attr('data-class', 'ac-1');
            jQuery('.tab-carousel').css('--data-position', '0%');
        }
    });

    // Scoreboard & sumary toggle
    jQuery('.fhd-tabs a').click(function(e){
        e.preventDefault();

        let dataId = jQuery(this).attr('href');

        // remove class & add class 
        jQuery(this).parent().find('a').removeClass('active');
        jQuery(this).addClass('active');

        jQuery(this).parents('.full-his-data').find('.fhd-tab-content').hide();
        jQuery(dataId).fadeIn();
    })

    // toggle content by clicking on the match 
    jQuery('.toggle-list-by-match').click(function(){
        jQuery(this).toggleClass('active');
        if(jQuery(this).hasClass('active')){
            jQuery(this).parent().find('.full-his-data').slideDown();
        }else{
            jQuery(this).parent().find('.full-his-data').slideUp();
        }
    })

})